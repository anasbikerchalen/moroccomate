import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  Copy,
  DownloadSimple,
  FilePdf,
  Image as ImageIcon,
  MapPinLine,
  X,
} from '@phosphor-icons/react';
import driverCardBg from '../../assets/images/moroccan_driver_card_bg_1798041480440.jpg';
import { cn } from '../../utils/cn';
import { downloadDriverCard, type CardExportFormat } from './driverCardExport';
import { findNeighborhoodDriverHint } from '../../move-around/driverCardPhrases';
import type {
  DriverCardPhrases,
  MoveAroundResolution,
  TransportOptionItem,
} from '../../move-around';

interface DriverCardDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  resolution: MoveAroundResolution;
  activeOption?: TransportOptionItem;
}

type DisplayMode = 'both' | 'ar' | 'fr';
type PriceMode = 'meter' | 'fixed';

function buildDriverCard(
  resolution: MoveAroundResolution,
  activeOption?: TransportOptionItem
): DriverCardPhrases {
  if (resolution.driverCard) {
    return resolution.driverCard;
  }

  const rawDest =
    resolution.destination.neighborhood || resolution.destination.placeName;
  const known = findNeighborhoodDriverHint(
    resolution.destination.cityId || resolution.cityProfile?.cityId,
    rawDest
  );
  const fallbackGate =
    resolution.destination.nearestDropOffPoint ||
    resolution.zone?.nearestDropOffGates?.[0];

  if (known) {
    return {
      destinationFrench: known.fr,
      destinationArabic: known.ar,
      destinationPhonetic: known.phonetic,
      nearestGateFrench: known.gateFr || (resolution.zone?.carAccess !== 'full' ? fallbackGate : undefined),
      nearestGateArabic: known.gateAr,
    };
  }

  return {
    destinationFrench: rawDest,
    destinationArabic: rawDest,
    nearestGateFrench: activeOption?.dropoffPoint || fallbackGate,
  };
}

export const DriverCardDialog: React.FC<DriverCardDialogProps> = ({
  open,
  onOpenChange,
  resolution,
  activeOption,
}) => {
  const defaultPriceMode: PriceMode =
    activeOption?.price.meterExpected === false ? 'fixed' : 'meter';
  const defaultFixedAmount =
    activeOption?.price.fixed ??
    activeOption?.price.max ??
    activeOption?.price.min ??
    30;

  const [displayMode, setDisplayMode] = useState<DisplayMode>('both');
  const [priceMode, setPriceMode] = useState<PriceMode>(defaultPriceMode);
  const [agreedMad, setAgreedMad] = useState<string>(String(defaultFixedAmount));
  const [copied, setCopied] = useState(false);
  const [saveMenuOpen, setSaveMenuOpen] = useState(false);
  const [savingFormat, setSavingFormat] = useState<CardExportFormat | null>(null);
  const [savedLabel, setSavedLabel] = useState<string | null>(null);
  const saveMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setPriceMode(activeOption?.price.meterExpected === false ? 'fixed' : 'meter');
    const nextAmount =
      activeOption?.price.fixed ??
      activeOption?.price.max ??
      activeOption?.price.min ??
      30;
    setAgreedMad(String(nextAmount));
    setCopied(false);
    setSaveMenuOpen(false);
    setSavingFormat(null);
    setSavedLabel(null);
  }, [
    open,
    activeOption?.id,
    activeOption?.price.fixed,
    activeOption?.price.max,
    activeOption?.price.min,
    activeOption?.price.meterExpected,
  ]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (saveMenuOpen) {
          setSaveMenuOpen(false);
        } else {
          onOpenChange(false);
        }
      }
    };
    const onDocClick = (e: MouseEvent) => {
      if (saveMenuRef.current && !saveMenuRef.current.contains(e.target as Node)) {
        setSaveMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('mousedown', onDocClick);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('mousedown', onDocClick);
    };
  }, [open, onOpenChange, saveMenuOpen]);

  const card = useMemo(
    () => buildDriverCard(resolution, activeOption),
    [resolution, activeOption]
  );

  const cityName = (
    resolution.destination.cityName ||
    resolution.cityProfile?.cityName ||
    'Marrakech'
  ).toUpperCase();

  const cleanMad = agreedMad.trim();
  const hasMad = /^\d+$/.test(cleanMad) && Number(cleanMad) > 0;

  const meterFr = card.meterPhraseFrench || 'Compteur s’il vous plaît';
  const meterAr = card.meterPhraseArabic || 'الكونتور عافاك أخويا';

  const fixedFr = hasMad
    ? `Prix convenu : ${cleanMad} MAD`
    : 'Prix total avant départ ?';
  const fixedAr = hasMad
    ? `متفقين على ${cleanMad} درهم`
    : 'شحال الثمن كامل عافاك؟';

  const copyPayload = useMemo(() => {
    const parts: string[] = [];
    if (displayMode !== 'fr') {
      parts.push(`السلام عليكم، بغيت نمشي لـ: ${card.destinationArabic}`);
      if (card.nearestGateArabic) parts.push(`جهة: ${card.nearestGateArabic}`);
      parts.push(priceMode === 'meter' ? meterAr : fixedAr);
    }
    if (displayMode !== 'ar') {
      if (parts.length > 0) parts.push('');
      parts.push(`Bonjour, je vais à : ${card.destinationFrench}`);
      if (card.nearestGateFrench) parts.push(`Arrêt : ${card.nearestGateFrench}`);
      parts.push(priceMode === 'meter' ? meterFr : fixedFr);
    }
    return parts.join('\n');
  }, [displayMode, card, priceMode, meterAr, fixedAr, meterFr, fixedFr]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyPayload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleDownload = async (format: CardExportFormat) => {
    setSaveMenuOpen(false);
    setSavingFormat(format);
    try {
      const destSlug =
        resolution.destination.neighborhood || resolution.destination.placeName;
      await downloadDriverCard(
        {
          bgUrl: driverCardBg,
          cityName,
          displayMode,
          priceMode,
          destinationArabic: card.destinationArabic,
          destinationFrench: card.destinationFrench,
          nearestGateArabic: card.nearestGateArabic,
          nearestGateFrench: card.nearestGateFrench,
          meterArabic: meterAr,
          meterFrench: meterFr,
          fixedLabelArabic: hasMad ? 'متفقين على الثمن:' : 'شحال الثمن كامل؟',
          fixedLabelFrench: hasMad ? 'Prix convenu' : 'Prix total ?',
          agreedMad: cleanMad,
          fileSlug: `${cityName}-taxi-pass-${destSlug}`,
        },
        format
      );
      setSavedLabel(format.toUpperCase());
      window.setTimeout(() => setSavedLabel(null), 2200);
    } catch {
      setSavedLabel(null);
    } finally {
      setSavingFormat(null);
    }
  };

  if (!open || typeof document === 'undefined') {
    return null;
  }

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="driver-card-title"
    >
      {/* Warm dark backdrop */}
      <div
        className="fixed inset-0 bg-[#141A17]/80 backdrop-blur-[3px]"
        onClick={() => onOpenChange(false)}
        aria-hidden="true"
      />

      <div className="relative z-10 w-full max-w-[600px] space-y-3">
        {/* Compact close button floating cleanly above card */}
        <div className="flex items-center justify-between px-1 text-[#F6EFE3]">
          <span className="text-[11px] font-semibold tracking-[0.14em] uppercase opacity-90">
            Hand phone to driver
          </span>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close driver card"
            className="min-h-[36px] min-w-[36px] rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors cursor-pointer"
          >
            <X weight="bold" className="w-4 h-4" />
          </button>
        </div>

        {/* REALISTIC COMPACT MOROCCAN CONCIERGE TAXI PASS CARD */}
        <div className="relative w-full aspect-[1.68/1] min-h-[250px] sm:min-h-[320px] rounded-2xl overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.5)] border border-[#B8924A]/50 bg-[#F7F1E2]">
          {/* Handcrafted Zellige & Ivory Tadelakt Background Texture */}
          <img
            src={driverCardBg}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
          />

          {/* Content safe-zone (clears left 18.5% zellige strip & right brass border) */}
          <div className="relative z-10 h-full flex flex-col justify-between pl-[22%] sm:pl-[21.5%] pr-5 sm:pr-8 py-4 sm:py-6">
            {/* Card top stamp */}
            <div className="flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-bold tracking-[0.18em] uppercase text-[#8A6A34]">
              <span className="truncate">{cityName} · TAXI PASS</span>
              <span className="shrink-0 text-[#1F4B34]/80">MOROCCAN MATE</span>
            </div>

            {/* Center Destination (instant car-window readability) */}
            <div className="my-auto py-1 sm:py-2 text-center space-y-2 sm:space-y-2.5">
              {displayMode !== 'fr' && (
                <div dir="rtl" className="space-y-0.5">
                  <p className="text-[11px] sm:text-xs font-semibold text-[#8A6A34]">
                    السلام عليكم، بغيت نمشي لـ
                  </p>
                  <h2
                    id="driver-card-title"
                    className={cn(
                      'font-bold text-[#14261E] leading-tight tracking-normal',
                      displayMode === 'ar'
                        ? 'text-3xl sm:text-5xl'
                        : 'text-2xl sm:text-[38px]'
                    )}
                  >
                    {card.destinationArabic}
                  </h2>
                  {card.nearestGateArabic && (
                    <p className="text-xs sm:text-sm font-medium text-[#5A4933]">
                      {card.nearestGateArabic}
                    </p>
                  )}
                </div>
              )}

              {displayMode === 'both' && (
                <div className="flex items-center justify-center gap-2.5 px-6" aria-hidden="true">
                  <span className="flex-1 h-px bg-[#C9B387]" />
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#B8924A]" />
                  <span className="flex-1 h-px bg-[#C9B387]" />
                </div>
              )}

              {displayMode !== 'ar' && (
                <div className="space-y-0.5">
                  {displayMode === 'fr' && (
                    <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-[#8A6A34]">
                      Bonjour, je vais à
                    </p>
                  )}
                  <p
                    id={displayMode === 'fr' ? 'driver-card-title' : undefined}
                    className={cn(
                      'font-display font-semibold text-[#182924] leading-tight',
                      displayMode === 'fr'
                        ? 'text-3xl sm:text-4xl'
                        : 'text-xl sm:text-[26px]'
                    )}
                  >
                    {card.destinationFrench}
                  </p>
                  {card.nearestGateFrench && (
                    <p className="inline-flex items-center justify-center gap-1 text-[11px] sm:text-xs font-medium text-[#7D4D26]">
                      <MapPinLine weight="fill" className="w-3.5 h-3.5 shrink-0 text-[#C85A32]" />
                      <span className="truncate max-w-[260px] sm:max-w-[360px]">
                        {card.nearestGateFrench}
                      </span>
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Bottom fare instruction bar inside the card */}
            <div className="pt-2.5 sm:pt-3 border-t border-[#D6C4A1] flex items-center justify-between gap-2">
              {priceMode === 'meter' ? (
                <>
                  {displayMode !== 'ar' ? (
                    <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.06em] text-[#1F4B34] truncate">
                      {meterFr}
                    </span>
                  ) : (
                    <span className="text-[11px] font-bold text-[#8A6A34]">
                      {cityName}
                    </span>
                  )}
                  {displayMode !== 'fr' && (
                    <span
                      dir="rtl"
                      className="text-sm sm:text-base font-extrabold text-[#1F4B34] whitespace-nowrap"
                    >
                      {meterAr}
                    </span>
                  )}
                </>
              ) : (
                <>
                  <div className="flex flex-col sm:flex-row sm:items-center sm:gap-2 min-w-0 leading-tight">
                    {displayMode !== 'fr' && (
                      <span
                        dir="rtl"
                        className="text-xs sm:text-sm font-extrabold text-[#A63D1E] whitespace-nowrap"
                      >
                        {hasMad ? 'متفقين على الثمن:' : 'شحال الثمن كامل؟'}
                      </span>
                    )}
                    {displayMode !== 'ar' && (
                      <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.06em] text-[#A63D1E] truncate">
                        {hasMad ? 'Prix convenu' : 'Prix total ?'}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 border border-[#C85A32]/60 bg-[#FFFBF2] rounded-md px-2 py-1 shrink-0 shadow-[inset_0_1px_2px_rgba(0,0,0,0.04)]">
                    <label className="sr-only" htmlFor="driver-card-mad-input">
                      Agreed total price in MAD
                    </label>
                    <input
                      id="driver-card-mad-input"
                      type="number"
                      inputMode="numeric"
                      min={5}
                      max={2000}
                      value={agreedMad}
                      onChange={(e) => setAgreedMad(e.target.value)}
                      className="w-12 sm:w-14 bg-transparent text-right text-sm sm:text-base font-extrabold text-[#A63D1E] tabular-nums focus:outline-none"
                    />
                    <span className="text-[11px] font-bold text-[#8A6A34]">
                      DH
                    </span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Sleek single-line controls BELOW the card */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-2">
            <div
              role="group"
              aria-label="Card language"
              className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-white/10 backdrop-blur-sm"
            >
              {(
                [
                  { id: 'both', label: 'AR+FR' },
                  { id: 'ar', label: 'AR' },
                  { id: 'fr', label: 'FR' },
                ] as Array<{ id: DisplayMode; label: string }>
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setDisplayMode(m.id)}
                  className={cn(
                    'min-h-[34px] px-2.5 text-[11px] font-bold rounded-md transition-colors cursor-pointer',
                    displayMode === m.id
                      ? 'bg-[#F7F1E2] text-[#14261E]'
                      : 'text-[#E8DFCE] hover:text-white'
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Fare mode"
              className="inline-flex items-center gap-0.5 p-0.5 rounded-lg bg-white/10 backdrop-blur-sm"
            >
              <button
                type="button"
                onClick={() => setPriceMode('meter')}
                className={cn(
                  'min-h-[34px] px-2.5 text-[11px] font-bold rounded-md transition-colors cursor-pointer',
                  priceMode === 'meter'
                    ? 'bg-[#1F4B34] text-white'
                    : 'text-[#E8DFCE] hover:text-white'
                )}
              >
                Meter
              </button>
              <button
                type="button"
                onClick={() => setPriceMode('fixed')}
                className={cn(
                  'min-h-[34px] px-2.5 text-[11px] font-bold rounded-md transition-colors cursor-pointer',
                  priceMode === 'fixed'
                    ? 'bg-[#C85A32] text-white'
                    : 'text-[#E8DFCE] hover:text-white'
                )}
              >
                Fixed
              </button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div ref={saveMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setSaveMenuOpen((prev) => !prev)}
                disabled={savingFormat !== null}
                aria-expanded={saveMenuOpen}
                aria-haspopup="menu"
                className="min-h-[36px] inline-flex items-center gap-1.5 rounded-lg bg-[#C85A32] hover:bg-[#B24D27] disabled:opacity-70 px-3 text-[11px] font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {savedLabel ? (
                  <>
                    <Check weight="bold" className="w-3.5 h-3.5" />
                    <span>Saved {savedLabel}</span>
                  </>
                ) : savingFormat ? (
                  <span>Saving…</span>
                ) : (
                  <>
                    <DownloadSimple weight="bold" className="w-3.5 h-3.5" />
                    <span>Save card</span>
                  </>
                )}
              </button>

              {saveMenuOpen && (
                <div
                  role="menu"
                  aria-label="Download format"
                  className="absolute right-0 bottom-full mb-2 w-44 rounded-xl bg-[#FFFDF9] border border-[#DFD2BC] shadow-xl py-1 z-20"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleDownload('png')}
                    className="w-full min-h-[38px] px-3 py-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#173042] hover:bg-[#F4ECE0] transition-colors cursor-pointer text-left"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ImageIcon weight="duotone" className="w-4 h-4 text-[#1F4B34]" />
                      <span>PNG image</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#8A6A34]">HD</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleDownload('jpg')}
                    className="w-full min-h-[38px] px-3 py-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#173042] hover:bg-[#F4ECE0] transition-colors cursor-pointer text-left"
                  >
                    <span className="inline-flex items-center gap-2">
                      <ImageIcon weight="duotone" className="w-4 h-4 text-[#C85A32]" />
                      <span>JPG photo</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#8A6A34]">Small</span>
                  </button>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => handleDownload('pdf')}
                    className="w-full min-h-[38px] px-3 py-1.5 flex items-center justify-between gap-2 text-xs font-semibold text-[#173042] hover:bg-[#F4ECE0] transition-colors cursor-pointer text-left"
                  >
                    <span className="inline-flex items-center gap-2">
                      <FilePdf weight="duotone" className="w-4 h-4 text-[#A63D1E]" />
                      <span>PDF pass</span>
                    </span>
                    <span className="text-[10px] font-bold text-[#8A6A34]">Print</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="min-h-[36px] inline-flex items-center gap-1.5 rounded-lg bg-[#F7F1E2] hover:bg-white px-3 text-[11px] font-bold text-[#14261E] transition-colors cursor-pointer whitespace-nowrap"
            >
              {copied ? (
                <>
                  <Check weight="bold" className="w-3.5 h-3.5 text-[#1F4B34]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy weight="bold" className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default DriverCardDialog;
