import React, { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import * as Accordion from '@radix-ui/react-accordion';
import { CaretDown } from '@phosphor-icons/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, Clock, MapPin, Navigation } from 'lucide-react';
import { localizePath, useLangPath } from '../utils/localeRouting';
import {
  getAdjacentBlogArticles,
  getAllBlogArticles,
  getBlogArticleBySlug,
  getLocalizedArticleContent,
  getRelatedBlogArticles,
  type ArticleBlock,
  type BlogArticle,
  type InlineSegment,
} from '../data/blog';
import { BLOG_UI_I18N } from '../data/blog/blogUiI18n';
import { resolveBlogPlace } from '../data/blog/placeResolver';
import { buildBlogArticleSeo, buildBlogIndexSeo } from '../data/seo/seoEngine';
import { SEO } from '../components/ui/SEO';
import { LocalizedLink } from '../components/ui/LocalizedLink';
import { BroadsheetHeader } from '../components/blog/BroadsheetHeader';
import { BroadsheetImage } from '../components/blog/BroadsheetImage';
import { InlinePlaceCard } from '../components/blog/InlinePlaceCard';
import { SiteFooter } from '../components/layout/SiteFooter';

function renderInlineSegments(segments: InlineSegment[], lang: ReturnType<typeof useLangPath>['lang']) {
  return segments.map((seg, i) => {
    if (seg.type === 'text') {
      return <React.Fragment key={i}>{seg.text}</React.Fragment>;
    }
    if (seg.type === 'strong') {
      return (
        <strong key={i} className="font-semibold text-[#29231F]">
          {seg.text}
        </strong>
      );
    }
    if (seg.type === 'place') {
      const resolved = resolveBlogPlace(seg.ref, lang);
      return (
        <LocalizedLink
          key={i}
          to={resolved.url}
          className="text-[#C85A32] font-semibold underline decoration-[#C85A32]/40 underline-offset-4 hover:decoration-[#C85A32] hover:text-[#9E4222] transition-colors"
        >
          {seg.label}
        </LocalizedLink>
      );
    }
    if (seg.type === 'blog') {
      return (
        <LocalizedLink
          key={i}
          to={`/blog/${seg.slug}`}
          className="text-[#C85A32] font-semibold underline decoration-[#C85A32]/40 underline-offset-4 hover:decoration-[#C85A32] hover:text-[#9E4222] transition-colors"
        >
          {seg.label}
        </LocalizedLink>
      );
    }
    if (seg.type === 'link') {
      return (
        <LocalizedLink
          key={i}
          to={seg.to}
          className="text-[#5E6D3B] font-semibold underline decoration-[#5E6D3B]/45 underline-offset-4 hover:decoration-[#5E6D3B] hover:text-[#4B582E] transition-colors"
        >
          {seg.label}
        </LocalizedLink>
      );
    }
    return (
      <LocalizedLink
        key={i}
        to={`/finder/${seg.city}/${seg.category}`}
        className="text-[#C85A32] font-semibold underline decoration-[#C85A32]/40 underline-offset-4 hover:decoration-[#C85A32] hover:text-[#9E4222] transition-colors"
      >
        {seg.label}
      </LocalizedLink>
    );
  });
}

export default function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang } = useLangPath();
  const ui = BLOG_UI_I18N[lang];
  const [readProgress, setReadProgress] = useState(0);

  const article = useMemo(() => getBlogArticleBySlug(slug), [slug]);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - doc.clientHeight;
      if (maxScroll <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [slug]);

  if (!article) {
    const fallbackSeo = buildBlogIndexSeo(lang);
    const fallbackArticles = getAllBlogArticles().slice(0, 3);
    return (
      <div className="min-h-screen bg-[#FAF7F2] text-[#29231F] font-sans">
        <SEO title={ui.notFoundTitle} description={ui.notFoundBody} canonical={fallbackSeo.canonical} noIndex />
        <BroadsheetHeader active="blog" />
        <main className="max-w-[960px] mx-auto px-4 sm:px-6 md:px-10 py-14">
          <div className="rounded-[24px] border border-[#E9D8C8] bg-[#FFFDF9] p-8 sm:p-10 shadow-[0_6px_24px_rgba(80,55,35,0.06)]">
            <span className="inline-flex items-center gap-1.5 bg-[#FAF3E0] text-[#8A6D1F] border border-[#C9A84C]/30 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
              404 · {ui.publicationTitle}
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-semibold text-[#29231F]">
              {ui.notFoundTitle}
            </h1>
            <p className="mt-3 text-sm sm:text-base text-[#625950] max-w-lg">{ui.notFoundBody}</p>
            <LocalizedLink
              to="/blog"
              className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#C9A84C] hover:bg-[#B89438] text-white text-xs font-semibold shadow-xs transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              <span>{ui.backToDispatches}</span>
            </LocalizedLink>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-5">
            {fallbackArticles.map((item) => {
              const itemLoc = getLocalizedArticleContent(item, lang);
              return (
                <LocalizedLink
                  key={item.slug}
                  to={`/blog/${item.slug}`}
                  className="group block rounded-2xl border border-[#E9D8C8] bg-[#FFFDF9] p-5 shadow-[0_4px_16px_rgba(80,55,35,0.05)] hover:border-[#C9A84C]/60 transition-all"
                >
                  <span className="font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#C85A32]">
                    {itemLoc.kickerCityLabel}
                  </span>
                  <h2 className="mt-1.5 font-display text-lg font-semibold text-[#29231F] group-hover:text-[#C85A32] transition-colors">
                    {itemLoc.title}
                  </h2>
                </LocalizedLink>
              );
            })}
          </div>
        </main>
      </div>
    );
  }

  return <BlogArticleView article={article} lang={lang} ui={ui} readProgress={readProgress} />;
}

function BlogArticleView({
  article,
  lang,
  ui,
  readProgress,
}: {
  article: BlogArticle;
  lang: ReturnType<typeof useLangPath>['lang'];
  ui: (typeof BLOG_UI_I18N)[keyof typeof BLOG_UI_I18N];
  readProgress: number;
}) {
  const localized = getLocalizedArticleContent(article, lang);
  const mentionedPlaces = useMemo(
    () => article.linkedPlaces.map((ref) => resolveBlogPlace(ref, lang)),
    [article.linkedPlaces, lang]
  );

  const schemaMentions = useMemo(() => {
    const combined: Array<{ name: string; url?: string; type?: string }> = [];
    const seen = new Set<string>();
    for (const p of mentionedPlaces) {
      const key = p.name.trim().toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        const schemaType = p.key.startsWith('things:')
          ? 'TouristAttraction'
          : p.key.includes(':sleep:')
            ? 'Hotel'
            : p.key.includes(':shopping:')
              ? 'Store'
              : 'Restaurant';
        combined.push({ name: p.name, url: localizePath(p.url, lang), type: schemaType });
      }
    }
    for (const name of article.featuredRestaurants ?? []) {
      const key = name.trim().toLowerCase();
      if (key && !seen.has(key)) {
        seen.add(key);
        combined.push({ name: name.trim(), type: 'Place' });
      }
    }
    return combined;
  }, [mentionedPlaces, article.featuredRestaurants, lang]);

  const orderedSidebarPlaces = useMemo(() => {
    const normalize = (s: string) =>
      s
        .toLowerCase()
        .replace(/[’‘`]/g, "'")
        .replace(/^(restaurant|café|cafe)\s+/i, '')
        .replace(/\s+(restaurant|agadir|marina|restaurant\s+agadir)+$/gi, '')
        .replace(/\s+(restaurant|agadir|marina)+$/gi, '')
        .replace(/\s+/g, ' ')
        .trim();

    if (!article.featuredRestaurants || article.featuredRestaurants.length === 0) {
      return mentionedPlaces.map((p) => ({
        key: p.key,
        name: p.name,
        subtitle: `${p.categoryLabel} · ${p.neighborhood}`,
        to: p.url,
        anchorId: undefined as string | undefined,
      }));
    }

    const subheadings = localized.blocks.filter(
      (b): b is Extract<ArticleBlock, { type: 'subheading' }> => b.type === 'subheading'
    );

    return article.featuredRestaurants.map((name, idx) => {
      const targetNorm = normalize(name);
      const targetParts = targetNorm
        .split(/\s*[&/]\s*/)
        .map((part) => normalize(part))
        .filter((part) => part.length >= 5);
      const exactPlace = mentionedPlaces.find((p) => {
        const placeNorm = normalize(p.name);
        return (
          p.name.trim().toLowerCase() === name.trim().toLowerCase() ||
          placeNorm === targetNorm ||
          targetParts.some(
            (part) =>
              placeNorm === part ||
              placeNorm.startsWith(part) ||
              part.startsWith(placeNorm)
          ) ||
          (targetNorm.length >= 6 &&
            (placeNorm.startsWith(targetNorm) || targetNorm.startsWith(placeNorm)))
        );
      });
      const matchingSubheading = subheadings.find((s) => {
        const subText = s.text.toLowerCase().replace(/[’‘`]/g, "'");
        return (
          subText.includes(name.toLowerCase().replace(/[’‘`]/g, "'")) ||
          subText.includes(targetNorm)
        );
      });

      if (exactPlace) {
        return {
          key: exactPlace.key,
          name: name.includes('&') ? name : exactPlace.name,
          subtitle: `${idx + 1}. ${exactPlace.categoryLabel} · ${exactPlace.neighborhood}`,
          to: exactPlace.url,
          anchorId: undefined as string | undefined,
        };
      }

      return {
        key: `featured-${idx}-${name}`,
        name,
        subtitle: `${idx + 1}. ${localized.kickerCityLabel}`,
        to: undefined as string | undefined,
        anchorId: matchingSubheading?.id,
      };
    });
  }, [article.featuredRestaurants, mentionedPlaces, localized.blocks, localized.kickerCityLabel]);

  const seoBundle = useMemo(
    () =>
      buildBlogArticleSeo({
        slug: article.slug,
        heroImageKey: article.heroImageKey,
        publishedAt: article.publishedAt,
        seoTitle: localized.seoTitle,
        seoDescription: localized.seoDescription,
        title: localized.title,
        authorName: localized.authorName,
        lang,
        keywords: localized.seoKeywords,
        aboutCity: localized.kickerCityLabel,
        mentions: schemaMentions,
        faqs: localized.faqs,
      }),
    [article, localized, lang, schemaMentions]
  );

  const chapters = useMemo(
    () =>
      localized.blocks.filter(
        (b): b is Extract<ArticleBlock, { type: 'heading' }> => b.type === 'heading'
      ),
    [localized.blocks]
  );

  const { prev, next } = useMemo(() => getAdjacentBlogArticles(article.slug), [article.slug]);
  const related = useMemo(() => getRelatedBlogArticles(article, 3), [article]);

  const DESK_THEME: Record<
    typeof article.desk,
    { accentText: string; surface: string; headerTint: string; barHex: string; border: string }
  > = {
    guides: {
      accentText: 'text-[#C85A32]',
      surface: 'bg-[#FAF6F0]',
      headerTint: 'bg-[#FDF0EA]',
      barHex: '#C85A32',
      border: 'border-[#DFD2BC]',
    },
    food: {
      accentText: 'text-[#A14524]',
      surface: 'bg-[#FDF5EF]',
      headerTint: 'bg-[#F8EAE0]',
      barHex: '#C85A32',
      border: 'border-[#E7D0BE]',
    },
    stays: {
      accentText: 'text-[#4A5A2F]',
      surface: 'bg-[#F3F6EC]',
      headerTint: 'bg-[#E7EEDB]',
      barHex: '#5E6D3B',
      border: 'border-[#D2DEC0]',
    },
    craft: {
      accentText: 'text-[#845E12]',
      surface: 'bg-[#FAF5E6]',
      headerTint: 'bg-[#F2E7C9]',
      barHex: '#C9A84C',
      border: 'border-[#E3D3A6]',
    },
    routes: {
      accentText: 'text-[#2A5463]',
      surface: 'bg-[#EFF5F7]',
      headerTint: 'bg-[#E0ECEF]',
      barHex: '#3A6F82',
      border: 'border-[#C6DAE0]',
    },
    transport: {
      accentText: 'text-[#2A5463]',
      surface: 'bg-[#EFF5F7]',
      headerTint: 'bg-[#E0ECEF]',
      barHex: '#3A6F82',
      border: 'border-[#C6DAE0]',
    },
    etiquette: {
      accentText: 'text-[#6B3A42]',
      surface: 'bg-[#F8F0F1]',
      headerTint: 'bg-[#EFE0E2]',
      barHex: '#8C525B',
      border: 'border-[#DFC8CB]',
    },
  };
  const deskTheme = DESK_THEME[article.desk];

  // Group sequential article blocks so every numbered pick renders inside its own
  // visually separated, shadowed editorial card for fast human & AI scanning.
  type BlockGroup =
    | { kind: 'pick'; heading: Extract<ArticleBlock, { type: 'subheading' }>; body: ArticleBlock[]; key: string }
    | { kind: 'single'; block: ArticleBlock; key: string };

  const groupedBlocks = useMemo<BlockGroup[]>(() => {
    const groups: BlockGroup[] = [];
    const blocks = localized.blocks;
    let i = 0;
    while (i < blocks.length) {
      const curr = blocks[i];
      if (curr.type === 'subheading') {
        const body: ArticleBlock[] = [];
        let j = i + 1;
        while (j < blocks.length) {
          const nextBlock = blocks[j];
          if (
            nextBlock.type === 'heading' ||
            nextBlock.type === 'subheading' ||
            nextBlock.type === 'comparison-table' ||
            nextBlock.type === 'figure' ||
            nextBlock.type === 'field-ledger' ||
            nextBlock.type === 'pullquote'
          ) {
            break;
          }
          body.push(nextBlock);
          j += 1;
        }
        groups.push({ kind: 'pick', heading: curr, body, key: `pick-${curr.id}-${i}` });
        i = j;
      } else {
        groups.push({ kind: 'single', block: curr, key: `single-${curr.type}-${i}` });
        i += 1;
      }
    }
    return groups;
  }, [localized.blocks]);

  const renderStandardBlock = (block: ArticleBlock, key: string) => {
    if (block.type === 'paragraph') {
      return (
        <p
          key={key}
          className="font-sans text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#29231F] mb-4 last:mb-0"
        >
          {renderInlineSegments(block.segments, lang)}
        </p>
      );
    }

    if (block.type === 'jump-nav') {
      return (
        <nav
          key={key}
          aria-label={block.title}
          className={`my-6 rounded-2xl border ${deskTheme.border} ${deskTheme.surface} p-5 shadow-[0_4px_16px_rgba(70,48,28,0.04)]`}
        >
          <p className={`font-sans text-[11px] font-bold tracking-[0.08em] ${deskTheme.accentText} mb-3`}>
            {block.title}
          </p>
          <div className="flex flex-wrap gap-2">
            {block.items.map((item) => (
              <a
                key={item.targetId}
                href={`#${item.targetId}`}
                className="inline-flex items-center px-3 py-1.5 rounded-lg border border-[#DFD2C3] bg-[#FFFDF9] hover:border-[#29231F] hover:text-[#1F241D] text-xs font-medium text-[#3B342C] shadow-[0_1px_4px_rgba(70,48,28,0.04)] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      );
    }

    if (block.type === 'comparison-table') {
      return (
        <div
          key={key}
          className="my-7 w-full max-w-full rounded-2xl border border-[#DFD2C3] bg-[#FFFDF9] shadow-[0_6px_22px_rgba(70,48,28,0.06)] overflow-hidden"
        >
          <div className="w-full overflow-x-auto">
            <table className="w-full text-start border-collapse text-xs sm:text-[13px]">
              <thead>
                <tr className={`${deskTheme.headerTint} border-b ${deskTheme.border}`}>
                  {block.columns.map((col, cIdx) => (
                    <th
                      key={cIdx}
                      scope="col"
                      className="px-4 py-3 text-start font-sans text-[11px] font-bold tracking-[0.04em] text-[#29231F] whitespace-nowrap"
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E9DDD0]">
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className={`${rIdx % 2 === 1 ? 'bg-[#FAF7F2]/75' : 'bg-[#FFFDF9]'} hover:bg-[#F3F6EC]/70 transition-colors`}
                  >
                    {row.cells.map((cell, cellIdx) => {
                      if (typeof cell === 'string') {
                        return (
                          <td
                            key={cellIdx}
                            className={`px-4 py-3 text-[#574F46] align-top ${
                              cellIdx === block.columns.length - 1
                                ? 'tabular-nums font-semibold text-[#1F241D] min-w-[115px]'
                                : ''
                            }`}
                          >
                            {cell}
                          </td>
                        );
                      }
                      if (cell.targetId) {
                        return (
                          <td key={cellIdx} className="px-4 py-3 font-semibold text-[#1F241D] align-top">
                            <a
                              href={`#${cell.targetId}`}
                              className={`${deskTheme.accentText} hover:underline underline-offset-4 transition-colors`}
                            >
                              {cell.label}
                            </a>
                          </td>
                        );
                      }
                      if (cell.ref) {
                        const resolved = resolveBlogPlace(cell.ref, lang);
                        return (
                          <td key={cellIdx} className="px-4 py-3 font-semibold text-[#1F241D] align-top">
                            <LocalizedLink
                              to={resolved.url}
                              className={`${deskTheme.accentText} hover:underline underline-offset-4 transition-colors`}
                            >
                              {cell.label}
                            </LocalizedLink>
                          </td>
                        );
                      }
                      return (
                        <td key={cellIdx} className="px-4 py-3 font-semibold text-[#1F241D] align-top">
                          {cell.label}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );
    }

    if (block.type === 'heading') {
      return (
        <div
          key={key}
          id={block.id}
          className="scroll-mt-10 mt-10 mb-5 pt-6 border-t border-[#DFD2C3]"
        >
          <div className="flex items-baseline gap-3">
            <span
              className={`font-sans text-xs font-bold tabular-nums px-2 py-0.5 rounded-md ${deskTheme.headerTint} ${deskTheme.accentText} shrink-0`}
            >
              {block.index}
            </span>
            <h2 className="font-display text-2xl sm:text-[27px] font-semibold leading-snug text-[#1F241D] text-balance">
              {block.text}
            </h2>
          </div>
        </div>
      );
    }

    if (block.type === 'quick-facts') {
      return (
        <dl
          key={key}
          className="mt-4 mb-4 rounded-xl border border-[#E5D8C9] bg-[#FAF6EE] px-4 py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5"
        >
          {block.items.map((item, fIdx) => {
            const isTrailingOdd =
              block.items.length % 2 === 1 && fIdx === block.items.length - 1;
            return (
              <div
                key={fIdx}
                className={`min-w-0 ${
                  isTrailingOdd ? 'sm:col-span-2 pt-2 border-t border-[#E5D8C9]/75' : ''
                }`}
              >
                <dt className="font-sans text-[10.5px] font-bold tracking-[0.04em] text-[#6E6459]">
                  {item.label}
                </dt>
                <dd className="font-sans text-[13px] font-medium text-[#1F241D] leading-snug mt-0.5 tabular-nums">
                  {item.value}
                </dd>
              </div>
            );
          })}
        </dl>
      );
    }

    if (block.type === 'bullet-list') {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <div
          key={key}
          className="my-5 rounded-xl border border-[#E9DDD0] bg-[#FAF7F2]/80 px-5 py-4"
        >
          <ListTag
            className={`space-y-2 ps-5 font-sans text-[15px] leading-relaxed text-[#29231F] ${
              block.ordered
                ? 'list-decimal marker:font-bold marker:text-[#5E6D3B]'
                : 'list-disc marker:text-[#C9A84C]'
            }`}
          >
            {block.items.map((item, bIdx) => (
              <li key={bIdx}>
                {item.lead && (
                  <strong className="font-semibold text-[#1F241D] me-1.5">
                    {item.lead}:
                  </strong>
                )}
                {renderInlineSegments(item.segments, lang)}
              </li>
            ))}
          </ListTag>
        </div>
      );
    }

    if (block.type === 'pullquote') {
      return (
        <blockquote
          key={key}
          className={`my-8 rounded-2xl border ${deskTheme.border} ${deskTheme.surface} p-6 sm:p-7 shadow-[0_4px_18px_rgba(70,48,28,0.05)]`}
        >
          <div className="h-[1px] w-12 mb-4" style={{ backgroundColor: deskTheme.barHex }} aria-hidden="true" />
          <p className="font-display italic text-xl sm:text-2xl leading-snug text-[#1F241D]">
            “{block.quote}”
          </p>
          {block.attribution && (
            <footer className={`mt-3 font-sans text-xs font-semibold ${deskTheme.accentText}`}>
              {block.attribution}
            </footer>
          )}
        </blockquote>
      );
    }

    if (block.type === 'figure') {
      return (
        <figure
          key={key}
          className="my-8 rounded-2xl border border-[#E5D6C5] bg-[#FFFDF9] p-3 shadow-[0_6px_22px_rgba(70,48,28,0.06)]"
        >
          <BroadsheetImage
            imageKey={block.imageKey}
            alt={block.caption}
            aspectClass="aspect-[4/3]"
          />
          <figcaption className="mt-2.5 px-1.5 font-sans text-xs text-[#625950]">
            {block.caption}
          </figcaption>
        </figure>
      );
    }

    if (block.type === 'place-dispatch') {
      return (
        <InlinePlaceCard
          key={key}
          placeRef={block.ref}
          note={block.note}
          compact={block.compact}
        />
      );
    }

    if (block.type === 'field-ledger') {
      const isCaution = block.tone === 'caution';
      return (
        <section
          key={key}
          className="my-8 rounded-2xl border border-[#DFD2C3] bg-[#FFFDF9] shadow-[0_6px_22px_rgba(70,48,28,0.06)] overflow-hidden"
        >
          <div
            className={`px-5 py-3.5 border-b border-[#DFD2C3] flex items-center justify-between gap-3 ${
              isCaution ? 'bg-[#FDF0EA]' : deskTheme.headerTint
            }`}
          >
            <h3 className="font-display text-base sm:text-lg font-semibold text-[#1F241D]">
              {block.title}
            </h3>
            <span
              className={`font-sans text-[11px] font-bold ${
                isCaution ? 'text-[#A14524]' : deskTheme.accentText
              }`}
            >
              {isCaution ? ui.noteCautionLabel : ui.noteFieldLabel}
            </span>
          </div>
          <dl className="divide-y divide-[#E9DDD0]">
            {block.rows.map((row, rIdx) => (
              <div
                key={rIdx}
                className="px-5 py-3.5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4 items-baseline"
              >
                <dt className="sm:col-span-5 font-sans text-xs font-semibold text-[#1F241D]">
                  {row.label}
                </dt>
                <dd className="sm:col-span-7">
                  <span className="font-sans text-xs font-bold text-[#A14524] block tabular-nums">
                    {row.value}
                  </span>
                  {row.detail && (
                    <span className="font-sans text-xs text-[#574F46] block mt-0.5">
                      {row.detail}
                    </span>
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      );
    }

    return null;
  };

  return (
    <div className="min-h-screen bg-[#F5F0E7] text-[#29231F] font-sans">
      <SEO
        title={seoBundle.title}
        description={seoBundle.description}
        canonical={seoBundle.canonical}
        type="article"
        image={seoBundle.image}
        schemaType={seoBundle.schemaType}
        schemaData={seoBundle.schemaData}
        breadcrumbs={seoBundle.breadcrumbs}
        faq={localized.faqs}
        cityKey={article.cityId}
        publishedTime={article.publishedAt}
        section={localized.kickerCityLabel}
      />

      {/* Reading Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-transparent pointer-events-none"
      >
        <div
          className="h-full transition-[width] duration-75"
          style={{ width: `${readProgress}%`, backgroundColor: deskTheme.barHex }}
        />
      </div>

      <BroadsheetHeader active="article" />

      <main className="max-w-[1220px] mx-auto px-4 sm:px-6 md:px-10 pt-6 sm:pt-8 pb-12">
        {/* Clean Unboxed Breadcrumb Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#DDD0C0]">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#625950]">
            <LocalizedLink
              to="/blog"
              className="inline-flex items-center gap-1.5 text-[#1F241D] hover:text-[#A14524] font-semibold transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              <span>{ui.backToDispatches}</span>
            </LocalizedLink>
            <span aria-hidden="true">/</span>
            <span className={`font-semibold ${deskTheme.accentText}`}>{ui.desks[article.desk]}</span>
            <span aria-hidden="true">/</span>
            <span className="inline-flex items-center gap-1 text-[#1F241D] font-medium">
              <MapPin className="w-3.5 h-3.5 text-[#5E6D3B]" aria-hidden="true" />
              <span>{localized.kickerCityLabel}</span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#625950] tabular-nums">
            <Clock className="w-3.5 h-3.5 text-[#5E6D3B]" aria-hidden="true" />
            <span>
              {article.readTimeMinutes} {ui.minReadSuffix}
            </span>
            <span aria-hidden="true">·</span>
            <time dateTime={article.publishedAt}>{article.publishedAt}</time>
          </div>
        </div>

        {/* Article Header Card (Split Hero on Desktop) */}
        <header className="mt-6 rounded-[24px] border border-[#DFD2C3] bg-[#FFFDF9] p-5 sm:p-8 shadow-[0_10px_30px_rgba(65,45,25,0.07)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2 text-xs font-sans">
                  <BookOpen className={`w-3.5 h-3.5 ${deskTheme.accentText}`} aria-hidden="true" />
                  <span className={`font-bold ${deskTheme.accentText}`}>
                    {ui.desks[article.desk]}
                  </span>
                  <span className="text-[#C4B6A6]" aria-hidden="true">·</span>
                  <span className="text-[#625950] font-medium">{localized.kickerCityLabel}</span>
                </div>

                <h1 className="mt-3.5 font-display text-[28px] sm:text-[36px] md:text-[42px] font-semibold leading-[1.12] tracking-tight text-[#1F241D] text-balance">
                  {localized.title}
                </h1>

                <p className="mt-4 font-sans text-[15.5px] sm:text-[17px] leading-relaxed text-[#574F46] max-w-xl">
                  {localized.deck}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E9DDD0] flex flex-wrap items-center gap-2 text-xs text-[#625950]">
                <LocalizedLink
                  to="/about"
                  className="text-[#1F241D] font-semibold underline decoration-[#C9A84C]/60 underline-offset-4 hover:text-[#A14524] transition-colors"
                >
                  {localized.authorName}
                </LocalizedLink>
                <span aria-hidden="true">·</span>
                <span>{localized.authorRole}</span>
              </div>
            </div>

            <figure className="lg:col-span-6 flex flex-col">
              <div className="rounded-2xl overflow-hidden border border-[#E5D8C9] shadow-[0_6px_20px_rgba(65,45,25,0.08)] flex-1">
                <BroadsheetImage
                  imageKey={article.heroImageKey}
                  alt={localized.heroCaption}
                  aspectClass="aspect-[16/10] lg:h-full"
                  priority
                />
              </div>
              <figcaption className="mt-2 font-sans text-[11.5px] text-[#6E6459]">
                {localized.heroCaption}
              </figcaption>
            </figure>
          </div>
        </header>

        {/* Main Reading Layout: Split Article Sections + Sticky Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 mt-8 gap-8 items-start">
          {/* Primary Prose Column */}
          <article className="min-w-0 lg:col-span-8 space-y-5">
            {groupedBlocks.map((group, gIdx) => {
              if (group.kind === 'pick') {
                const sub = group.heading;
                const resolvedRef = sub.ref ? resolveBlogPlace(sub.ref, lang) : null;
                return (
                  <section
                    key={group.key}
                    id={sub.id}
                    className="scroll-mt-8 rounded-[20px] border border-[#DFD2C3] bg-[#FFFDF9] p-5 sm:p-6 shadow-[0_6px_22px_rgba(65,45,25,0.055)]"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-3.5 border-b border-[#ECE1D5]">
                      <div className="flex items-start gap-3 min-w-0">
                        {sub.rank && (
                          <span
                            className={`inline-flex items-center justify-center w-9 h-9 rounded-xl font-display text-lg font-bold tabular-nums shrink-0 ${deskTheme.headerTint} ${deskTheme.accentText}`}
                          >
                            {sub.rank.padStart(2, '0')}
                          </span>
                        )}
                        <div className="min-w-0">
                          <h3 className="font-display text-xl sm:text-[23px] font-semibold leading-snug text-[#1F241D] text-balance">
                            {sub.text}
                          </h3>
                          {sub.subtitle && (
                            <p className="mt-0.5 font-sans text-xs font-medium text-[#6E6459]">
                              {sub.subtitle}
                            </p>
                          )}
                        </div>
                      </div>
                      {resolvedRef && !resolvedRef.isFallback && (
                        <LocalizedLink
                          to={resolvedRef.url}
                          className={`inline-flex items-center gap-1 text-xs font-sans font-semibold ${deskTheme.accentText} hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0 mt-1`}
                        >
                          <span>{ui.viewListing}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" aria-hidden="true" />
                        </LocalizedLink>
                      )}
                    </div>

                    <div className="pt-4">
                      {group.body.map((innerBlock, bIdx) =>
                        renderStandardBlock(innerBlock, `${group.key}-b-${bIdx}`)
                      )}
                      {(!resolvedRef || resolvedRef.isFallback) && (sub.address || sub.mapsUrl) && (
                        <div className={`mt-4 rounded-xl border ${deskTheme.border} ${deskTheme.surface} px-4 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3`}>
                          <div className="flex items-start gap-2.5 min-w-0">
                            <MapPin
                              className={`w-4 h-4 shrink-0 mt-0.5 ${deskTheme.accentText}`}
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <span className="block font-sans text-[10.5px] font-bold tracking-[0.04em] text-[#6E6459]">
                                {ui.addressLabel}
                              </span>
                              <span className="block font-sans text-[13px] font-medium text-[#1F241D] leading-snug mt-0.5">
                                {sub.address || sub.text}
                              </span>
                            </div>
                          </div>
                          {sub.mapsUrl && (
                            <a
                              href={sub.mapsUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#29231F] bg-[#29231F] hover:bg-[#1F241D] text-white px-3.5 py-2 text-xs font-sans font-semibold whitespace-nowrap shrink-0 transition-colors"
                            >
                              <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>{ui.googleMapsDirections}</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </section>
                );
              }

              // Wrap standalone heading/paragraph/table blocks cleanly
              const isCardWrapped =
                group.block.type === 'paragraph' ||
                group.block.type === 'bullet-list';
              if (isCardWrapped) {
                return (
                  <div
                    key={`${group.key}-${gIdx}`}
                    className="rounded-2xl border border-[#E5D8C9] bg-[#FFFDF9] px-5 sm:px-7 py-5 shadow-[0_3px_14px_rgba(65,45,25,0.04)]"
                  >
                    {renderStandardBlock(group.block, group.key)}
                  </div>
                );
              }

              return renderStandardBlock(group.block, group.key);
            })}

            {localized.faqs && localized.faqs.length > 0 && (
              <section
                id="article-faq"
                aria-labelledby="article-faq-heading"
                className="mt-10 border-t-2 border-[#173042]/15 pt-8"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#8E5B37]">
                  Quick Answers
                </p>
                <h2
                  id="article-faq-heading"
                  className="mt-1 font-display text-2xl sm:text-[28px] font-semibold text-[#173042] pb-5"
                >
                  {ui.faqHeading}
                </h2>
                <Accordion.Root
                  type="multiple"
                  defaultValue={localized.faqs.map((_, idx) => `faq-${idx}`)}
                  className="border-y border-[#DFD2BC] divide-y divide-[#E5D9C5]"
                >
                  {localized.faqs.map((item, idx) => (
                    <Accordion.Item key={idx} value={`faq-${idx}`}>
                      <Accordion.Header>
                        <Accordion.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-start font-display text-base sm:text-lg font-semibold text-[#173042] hover:text-[#C85A32] transition-colors cursor-pointer">
                          <span>{item.question}</span>
                          <CaretDown
                            weight="bold"
                            aria-hidden="true"
                            className="w-4 h-4 shrink-0 text-[#C85A32] transition-transform duration-200 group-data-[state=open]:rotate-180"
                          />
                        </Accordion.Trigger>
                      </Accordion.Header>
                      <Accordion.Content
                        forceMount
                        className="pb-4 font-sans text-sm sm:text-[15px] leading-relaxed text-[#4C4339] data-[state=closed]:hidden"
                      >
                        {item.answer}
                      </Accordion.Content>
                    </Accordion.Item>
                  ))}
                </Accordion.Root>
              </section>
            )}
          </article>

          {/* Sticky Sidebar Cards */}
          <aside className="min-w-0 lg:col-span-4 lg:sticky lg:top-6 space-y-5">
            {/* Chapters Card */}
            {chapters.length > 0 && (
              <div className="rounded-2xl border border-[#E9D8C8] bg-[#FFFDF9] p-5 shadow-[0_4px_20px_rgba(80,55,35,0.05)]">
                <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32] pb-3 border-b border-[#E9D8C8]/70">
                  {ui.chaptersHeading}
                </h2>
                <nav aria-label="Article chapters" className="divide-y divide-[#E9D8C8]/50">
                  {chapters.map((ch) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className="py-2.5 flex items-baseline gap-2.5 text-xs font-sans text-[#625950] hover:text-[#C85A32] transition-colors"
                    >
                      <span className="font-semibold text-[#8A6D1F] shrink-0">
                        {ch.index}
                      </span>
                      <span className="font-medium leading-snug">{ch.text}</span>
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Mentioned Places Card */}
            {orderedSidebarPlaces.length > 0 && (
              <div className="rounded-2xl border border-[#E9D8C8] bg-[#FFFDF9] p-5 shadow-[0_4px_20px_rgba(80,55,35,0.05)]">
                <h2 className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-[#C85A32] pb-3 border-b border-[#E9D8C8]/70">
                  {ui.mentionedHeading}
                </h2>
                <div className="divide-y divide-[#E9D8C8]/50">
                  {orderedSidebarPlaces.map((entry) =>
                    entry.to ? (
                      <LocalizedLink
                        key={entry.key}
                        to={entry.to}
                        className="group py-2.5 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71685F] block">
                            {entry.subtitle}
                          </span>
                          <span className="font-sans text-sm font-semibold text-[#29231F] group-hover:text-[#C85A32] transition-colors block mt-0.5">
                            {entry.name}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-[#C9A84C] group-hover:text-[#C85A32] shrink-0 mt-1 rtl:-scale-x-100"
                          aria-hidden="true"
                        />
                      </LocalizedLink>
                    ) : entry.anchorId ? (
                      <a
                        key={entry.key}
                        href={`#${entry.anchorId}`}
                        className="group py-2.5 flex items-start justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71685F] block">
                            {entry.subtitle}
                          </span>
                          <span className="font-sans text-sm font-semibold text-[#29231F] group-hover:text-[#C85A32] transition-colors block mt-0.5">
                            {entry.name}
                          </span>
                        </div>
                        <ArrowRight
                          className="w-3.5 h-3.5 text-[#71685F] group-hover:text-[#C85A32] shrink-0 mt-1 rtl:rotate-180"
                          aria-hidden="true"
                        />
                      </a>
                    ) : (
                      <div key={entry.key} className="py-2.5">
                        <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.12em] text-[#71685F] block">
                          {entry.subtitle}
                        </span>
                        <span className="font-sans text-sm font-semibold text-[#29231F] block mt-0.5">
                          {entry.name}
                        </span>
                      </div>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Explore City Finder Card */}
            <div className="rounded-2xl border border-[#E9D8C8] bg-[#FAF3EA] p-5 shadow-[0_4px_20px_rgba(80,55,35,0.05)]">
              <p className="font-sans text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A6D1F]">
                {localized.kickerCityLabel}
              </p>
              <h2 className="mt-1 font-display text-lg font-semibold text-[#29231F]">
                {ui.exploreCityHeading}
              </h2>
              <div className="mt-4 grid grid-cols-2 gap-2">
                {(['food', 'sleep', 'things-to-do', 'shopping'] as const).map((cat) => (
                  <LocalizedLink
                    key={cat}
                    to={`/finder/${article.cityId}/${cat}`}
                    className="px-3 py-2 rounded-xl bg-[#FFFDF9] border border-[#E9D8C8] hover:border-[#C9A84C] hover:text-[#C85A32] text-xs font-semibold text-[#29231F] shadow-xs transition-all text-center"
                  >
                    {ui.exploreCategories[cat]}
                  </LocalizedLink>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Previous / Next Article Cards */}
        {(prev || next) && (
          <nav
            aria-label="Adjacent articles"
            className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            <div>
              {prev && (
                <LocalizedLink
                  to={`/blog/${prev.slug}`}
                  className="group block h-full rounded-2xl border border-[#E9D8C8] bg-[#FFFDF9] p-5 shadow-[0_4px_16px_rgba(80,55,35,0.05)] hover:border-[#C9A84C]/60 transition-all"
                >
                  <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#71685F]">
                    <ArrowLeft className="w-3.5 h-3.5 text-[#C9A84C] rtl:rotate-180" aria-hidden="true" />
                    <span>{ui.previousDispatch}</span>
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#29231F] group-hover:text-[#C85A32] transition-colors text-balance">
                    {getLocalizedArticleContent(prev, lang).title}
                  </h3>
                </LocalizedLink>
              )}
            </div>
            <div className="md:text-end">
              {next && (
                <LocalizedLink
                  to={`/blog/${next.slug}`}
                  className="group block h-full rounded-2xl border border-[#E9D8C8] bg-[#FFFDF9] p-5 shadow-[0_4px_16px_rgba(80,55,35,0.05)] hover:border-[#C9A84C]/60 transition-all"
                >
                  <span className="inline-flex items-center gap-1.5 font-sans text-[11px] font-bold uppercase tracking-[0.14em] text-[#71685F]">
                    <span>{ui.nextDispatch}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#C9A84C] rtl:rotate-180" aria-hidden="true" />
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-[#29231F] group-hover:text-[#C85A32] transition-colors text-balance">
                    {getLocalizedArticleContent(next, lang).title}
                  </h3>
                </LocalizedLink>
              )}
            </div>
          </nav>
        )}

        {/* Related Articles Grid */}
        <section className="mt-12 pt-8 border-t border-[#E9D8C8]/60">
          <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#29231F] mb-5">
            {ui.relatedDispatches}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {related.map((item) => {
              const itemLoc = getLocalizedArticleContent(item, lang);
              return (
                <article key={item.slug}>
                  <LocalizedLink
                    to={`/blog/${item.slug}`}
                    className="group block h-full rounded-[22px] border border-[#E9D8C8] bg-[#FFFDF9] p-4 shadow-[0_6px_24px_rgba(80,55,35,0.06)] hover:border-[#C9A84C]/60 hover:shadow-[0_10px_28px_rgba(80,55,35,0.10)] transition-all"
                  >
                    <BroadsheetImage
                      imageKey={item.heroImageKey}
                      alt={itemLoc.heroCaption}
                      aspectClass="aspect-[4/3]"
                    />
                    <div className="mt-3.5 flex items-center gap-2 font-sans text-[11px] text-[#71685F]">
                      <span className="font-bold uppercase tracking-[0.12em] text-[#C85A32]">
                        {itemLoc.kickerCityLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {item.readTimeMinutes} {ui.minReadSuffix}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-display text-lg font-semibold leading-snug text-[#29231F] group-hover:text-[#C85A32] transition-colors text-balance">
                      {itemLoc.title}
                    </h3>
                  </LocalizedLink>
                </article>
              );
            })}
          </div>
        </section>

        <SiteFooter variant="editorial" className="mt-14" />
      </main>
    </div>
  );
}
