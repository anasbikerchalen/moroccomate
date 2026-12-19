import React, { useState } from 'react';
import { Compass, MapPin, Copy, Check } from 'lucide-react';
import type { ShopMedinaNavigation } from '../../../types/shop';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopWayfinderSectionProps {
  medinaNav?: ShopMedinaNavigation;
}

export const ShopWayfinderSection: React.FC<ShopWayfinderSectionProps> = ({ medinaNav }) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop;
  const [copiedW3w, setCopiedW3w] = useState(false);

  if (!medinaNav) return null;

  const hasSteps = Array.isArray(medinaNav.nav_steps) && medinaNav.nav_steps.length > 0;
  const hasMeta = Boolean(
    medinaNav.landmark ||
      medinaNav.distance_text ||
      medinaNav.what3words ||
      (medinaNav.nearby_landmarks && medinaNav.nearby_landmarks.length > 0)
  );

  if (!hasSteps && !hasMeta) return null;

  const handleCopyW3w = () => {
    if (!medinaNav.what3words) return;
    navigator.clipboard?.writeText(medinaNav.what3words).catch(() => {});
    setCopiedW3w(true);
    setTimeout(() => setCopiedW3w(false), 2000);
  };

  return (
    <section className="border-y border-[#DFD2BC] py-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <Compass className="w-5 h-5 text-[#C85A32] shrink-0" />
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173042]">
            {ui.wayfinder.title}
          </h2>
        </div>
        {medinaNav.distance_text && (
          <span className="text-xs sm:text-sm font-semibold text-[#1F4B34] tabular-nums">
            {medinaNav.distance_text}
          </span>
        )}
      </div>

      <p className="text-xs sm:text-sm text-[#615B52]">{ui.wayfinder.subtitle}</p>

      {hasMeta && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2 border-t border-[#E5D9C5]">
          {medinaNav.landmark && (
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
                {ui.wayfinder.landmarkLabel}
              </div>
              <div className="flex items-center gap-1.5 text-sm font-semibold text-[#173042]">
                <MapPin className="w-3.5 h-3.5 text-[#C85A32] shrink-0" />
                <span>{medinaNav.landmark}</span>
              </div>
            </div>
          )}

          {medinaNav.what3words && (
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
                {ui.wayfinder.what3wordsLabel}
              </div>
              <div className="flex items-center gap-2">
                <code className="text-sm font-mono font-semibold text-[#173042]" dir="ltr">
                  ///{medinaNav.what3words.replace(/^\/+/, '')}
                </code>
                <button
                  type="button"
                  onClick={handleCopyW3w}
                  className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border border-[#DFD2BC] text-[11px] font-semibold text-[#4C4339] hover:bg-[#FAF7F2] transition-colors cursor-pointer"
                >
                  {copiedW3w ? <Check className="w-3 h-3 text-[#1F4B34]" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedW3w ? ui.actions.copied : ui.actions.copyWhat3Words}</span>
                </button>
              </div>
            </div>
          )}

          {medinaNav.nearby_landmarks && medinaNav.nearby_landmarks.length > 0 && (
            <div className="space-y-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
                {ui.wayfinder.nearbyLandmarksLabel}
              </div>
              <p className="text-sm text-[#3F372E]">
                {medinaNav.nearby_landmarks.join(' · ')}
              </p>
            </div>
          )}
        </div>
      )}

      {hasSteps && (
        <div className="pt-3 border-t border-[#E5D9C5] space-y-2.5">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
            {ui.wayfinder.stepsTitle}
          </h3>
          <ol className="divide-y divide-[#EFE7D9]">
            {medinaNav.nav_steps.map((step, idx) => (
              <li key={idx} className="py-2.5 flex items-start gap-3">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#F4E8D2] text-xs font-bold text-[#7D4B16] tabular-nums">
                  {idx + 1}
                </span>
                <span className="text-sm text-[#1F241D] leading-relaxed pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      )}
    </section>
  );
};
