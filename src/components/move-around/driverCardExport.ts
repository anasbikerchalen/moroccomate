export type CardExportFormat = 'png' | 'jpg' | 'pdf';

export interface DriverCardExportPayload {
  bgUrl: string;
  cityName: string;
  displayMode: 'both' | 'ar' | 'fr';
  priceMode: 'meter' | 'fixed';
  destinationArabic: string;
  destinationFrench: string;
  nearestGateArabic?: string;
  nearestGateFrench?: string;
  meterArabic: string;
  meterFrench: string;
  fixedLabelArabic: string;
  fixedLabelFrench: string;
  agreedMad: string;
  fileSlug: string;
}

const CARD_W = 1200;
const CARD_H = 714; // matches 1.68:1 card ratio

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not load card background image.'));
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  w: number,
  h: number
) {
  const scale = Math.max(w / img.width, h / img.height);
  const sw = img.width * scale;
  const sh = img.height * scale;
  const dx = (w - sw) / 2;
  const dy = (h - sh) / 2;
  ctx.drawImage(img, dx, dy, sw, sh);
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function wrapLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  maxLines = 2
): string[] {
  const words = text.trim().split(/\s+/);
  if (words.length === 0) return [];
  const lines: string[] = [];
  let current = words[0];

  for (let i = 1; i < words.length; i++) {
    const test = `${current} ${words[i]}`;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      lines.push(current);
      if (lines.length === maxLines - 1) {
        current = words.slice(i).join(' ');
        break;
      }
      current = words[i];
    }
  }
  lines.push(current);
  return lines;
}

function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

/**
 * Minimal valid PDF 1.4 builder wrapping a single full-bleed JPEG image.
 * Works offline inside iframes without window.open or external libraries.
 */
function buildSingleImagePdf(jpegBytes: Uint8Array, imgW: number, imgH: number): Blob {
  const enc = new TextEncoder();
  const pageW = 600;
  const pageH = Math.round((imgH / imgW) * pageW);

  const chunks: Uint8Array[] = [];
  const offsets: number[] = [0];
  let bytePos = 0;

  const pushStr = (s: string) => {
    const b = enc.encode(s);
    chunks.push(b);
    bytePos += b.length;
  };
  const pushBytes = (b: Uint8Array) => {
    chunks.push(b);
    bytePos += b.length;
  };

  pushStr('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  // 1: Catalog
  offsets.push(bytePos);
  pushStr('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  offsets.push(bytePos);
  pushStr('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page
  offsets.push(bytePos);
  pushStr(
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> >> /MediaBox [0 0 ${pageW} ${pageH}] /Contents 5 0 R >>\nendobj\n`
  );

  // 4: Image XObject (JPEG / DCTDecode)
  offsets.push(bytePos);
  pushStr(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  pushBytes(jpegBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Content stream
  const stream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  offsets.push(bytePos);
  pushStr(`5 0 obj\n<< /Length ${stream.length} >>\nstream\n${stream}endstream\nendobj\n`);

  // xref
  const xrefPos = bytePos;
  pushStr(`xref\n0 ${offsets.length}\n`);
  pushStr('0000000000 65535 f \n');
  for (let i = 1; i < offsets.length; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(
    `trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`
  );

  return new Blob(chunks as BlobPart[], { type: 'application/pdf' });
}

function canvasToBlob(
  canvas: HTMLCanvasElement,
  mimeType: string,
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('Could not export card image.'));
      },
      mimeType,
      quality
    );
  });
}

export async function downloadDriverCard(
  payload: DriverCardExportPayload,
  format: CardExportFormat
): Promise<void> {
  if (document.fonts?.ready) {
    await document.fonts.ready;
  }

  const canvas = document.createElement('canvas');
  canvas.width = CARD_W;
  canvas.height = CARD_H;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available.');

  // Base cream fill + authentic Moroccan zellige background
  ctx.fillStyle = '#F7F1E2';
  ctx.fillRect(0, 0, CARD_W, CARD_H);

  const bgImg = await loadImage(payload.bgUrl);
  drawCoverImage(ctx, bgImg, CARD_W, CARD_H);

  // Subtle brass outer edge frame
  ctx.strokeStyle = 'rgba(184, 146, 74, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, CARD_W - 4, CARD_H - 4);

  // Safe content area clearing the left zellige border (~21.5%) and right ornament
  const contentLeft = Math.round(CARD_W * 0.215);
  const contentRight = CARD_W - 68;
  const contentWidth = contentRight - contentLeft;
  const centerX = contentLeft + contentWidth / 2;

  const sansFont = '"Inter", "Segoe UI", system-ui, -apple-system, sans-serif';
  const serifFont = '"Cormorant Garamond", "Georgia", serif';
  const arabicFont = '"Tajawal", "Cairo", "Noto Sans Arabic", "Segoe UI", sans-serif';

  // Top stamp row
  ctx.textBaseline = 'top';
  ctx.font = `700 20px ${sansFont}`;
  ctx.fillStyle = '#8A6A34';
  ctx.textAlign = 'left';
  ctx.fillText(`${payload.cityName}  ·  TAXI PASS`, contentLeft, 50);

  ctx.fillStyle = 'rgba(31, 75, 52, 0.85)';
  ctx.textAlign = 'right';
  ctx.fillText('MOROCCAN MATE', contentRight, 50);

  // Center destination block
  const centerAreaTop = 120;
  const centerAreaBottom = 568;
  const showAr = payload.displayMode !== 'fr';
  const showFr = payload.displayMode !== 'ar';

  const arSize = payload.displayMode === 'ar' ? 92 : 70;
  const frSize = payload.displayMode === 'fr' ? 76 : 54;

  // Measure vertical heights for balanced centering
  ctx.font = `700 ${arSize}px ${arabicFont}`;
  const arLines = showAr ? wrapLines(ctx, payload.destinationArabic, contentWidth - 40, 2) : [];

  ctx.font = `600 ${frSize}px ${serifFont}`;
  const frLines = showFr ? wrapLines(ctx, payload.destinationFrench, contentWidth - 40, 2) : [];

  let blockH = 0;
  if (showAr) {
    blockH += 34 + arLines.length * (arSize + 14);
    if (payload.nearestGateArabic) blockH += 36;
  }
  if (showAr && showFr) {
    blockH += 56;
  }
  if (showFr) {
    if (payload.displayMode === 'fr') blockH += 34;
    blockH += frLines.length * (frSize + 10);
    if (payload.nearestGateFrench) blockH += 36;
  }

  let y = Math.round((centerAreaTop + centerAreaBottom - blockH) / 2);
  ctx.textAlign = 'center';

  if (showAr) {
    ctx.direction = 'rtl';
    ctx.font = `600 24px ${arabicFont}`;
    ctx.fillStyle = '#8A6A34';
    ctx.fillText('السلام عليكم، بغيت نمشي لـ', centerX, y);
    y += 38;

    ctx.font = `700 ${arSize}px ${arabicFont}`;
    ctx.fillStyle = '#14261E';
    for (const line of arLines) {
      ctx.fillText(line, centerX, y);
      y += arSize + 14;
    }

    if (payload.nearestGateArabic) {
      ctx.font = `500 26px ${arabicFont}`;
      ctx.fillStyle = '#5A4933';
      ctx.fillText(payload.nearestGateArabic, centerX, y);
      y += 38;
    }
    ctx.direction = 'ltr';
  }

  if (showAr && showFr) {
    const divY = y + 24;
    ctx.strokeStyle = '#C9B387';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(contentLeft + 80, divY);
    ctx.lineTo(centerX - 24, divY);
    ctx.moveTo(centerX + 24, divY);
    ctx.lineTo(contentRight - 80, divY);
    ctx.stroke();

    // Brass diamond ornament
    ctx.save();
    ctx.translate(centerX, divY);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = '#B8924A';
    ctx.fillRect(-6, -6, 12, 12);
    ctx.restore();

    y += 56;
  }

  if (showFr) {
    if (payload.displayMode === 'fr') {
      ctx.font = `600 22px ${sansFont}`;
      ctx.fillStyle = '#8A6A34';
      ctx.fillText('BONJOUR, JE VAIS À', centerX, y);
      y += 34;
    }

    ctx.font = `600 ${frSize}px ${serifFont}`;
    ctx.fillStyle = '#182924';
    for (const line of frLines) {
      ctx.fillText(line, centerX, y);
      y += frSize + 10;
    }

    if (payload.nearestGateFrench) {
      ctx.font = `500 24px ${sansFont}`;
      ctx.fillStyle = '#7D4D26';
      ctx.fillText(payload.nearestGateFrench, centerX, y + 4);
    }
  }

  // Bottom fare instruction strip
  const lineY = CARD_H - 118;
  ctx.strokeStyle = '#D6C4A1';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(contentLeft, lineY);
  ctx.lineTo(contentRight, lineY);
  ctx.stroke();

  const rowMidY = lineY + 46;
  ctx.textBaseline = 'middle';

  if (payload.priceMode === 'meter') {
    if (showFr) {
      ctx.direction = 'ltr';
      ctx.textAlign = 'left';
      ctx.font = `700 24px ${sansFont}`;
      ctx.fillStyle = '#1F4B34';
      ctx.fillText(payload.meterFrench.toUpperCase(), contentLeft, rowMidY);
    } else {
      ctx.textAlign = 'left';
      ctx.font = `700 22px ${sansFont}`;
      ctx.fillStyle = '#8A6A34';
      ctx.fillText(payload.cityName, contentLeft, rowMidY);
    }

    if (showAr) {
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.font = `700 32px ${arabicFont}`;
      ctx.fillStyle = '#1F4B34';
      ctx.fillText(payload.meterArabic, contentRight, rowMidY);
      ctx.direction = 'ltr';
    }
  } else {
    // Fixed price stamped box
    const boxW = 190;
    const boxH = 58;
    const boxX = contentRight - boxW;
    const boxY = rowMidY - boxH / 2;

    drawRoundedRect(ctx, boxX, boxY, boxW, boxH, 10);
    ctx.fillStyle = '#FFFBF2';
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 90, 50, 0.7)';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const priceText = payload.agreedMad.trim() ? `${payload.agreedMad.trim()} DH` : '--- DH';
    ctx.textAlign = 'center';
    ctx.font = `800 30px ${sansFont}`;
    ctx.fillStyle = '#A63D1E';
    ctx.fillText(priceText, boxX + boxW / 2, rowMidY + 1);

    ctx.textAlign = 'left';
    if (showAr && showFr) {
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.font = `700 27px ${arabicFont}`;
      ctx.fillStyle = '#A63D1E';
      ctx.fillText(payload.fixedLabelArabic, boxX - 24, rowMidY - 12);
      ctx.direction = 'ltr';

      ctx.textAlign = 'right';
      ctx.font = `700 18px ${sansFont}`;
      ctx.fillStyle = '#A63D1E';
      ctx.fillText(payload.fixedLabelFrench.toUpperCase(), boxX - 24, rowMidY + 16);
    } else if (showAr) {
      ctx.direction = 'rtl';
      ctx.textAlign = 'right';
      ctx.font = `700 30px ${arabicFont}`;
      ctx.fillStyle = '#A63D1E';
      ctx.fillText(payload.fixedLabelArabic, boxX - 24, rowMidY);
      ctx.direction = 'ltr';
    } else {
      ctx.textAlign = 'right';
      ctx.font = `700 24px ${sansFont}`;
      ctx.fillStyle = '#A63D1E';
      ctx.fillText(payload.fixedLabelFrench.toUpperCase(), boxX - 24, rowMidY);
    }
  }

  const safeSlug = payload.fileSlug
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'marrakech-taxi-pass';

  if (format === 'png') {
    const blob = await canvasToBlob(canvas, 'image/png');
    triggerBlobDownload(blob, `${safeSlug}.png`);
    return;
  }

  if (format === 'jpg') {
    const blob = await canvasToBlob(canvas, 'image/jpeg', 0.94);
    triggerBlobDownload(blob, `${safeSlug}.jpg`);
    return;
  }

  // PDF (embedded high-res JPEG)
  const jpegBlob = await canvasToBlob(canvas, 'image/jpeg', 0.94);
  const bytes = new Uint8Array(await jpegBlob.arrayBuffer());
  const pdfBlob = buildSingleImagePdf(bytes, CARD_W, CARD_H);
  triggerBlobDownload(pdfBlob, `${safeSlug}.pdf`);
}
