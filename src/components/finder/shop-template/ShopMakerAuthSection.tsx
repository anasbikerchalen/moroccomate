import React from 'react';
import { Award, ShieldCheck, Store, RotateCcw, Lightbulb } from 'lucide-react';
import type { AuthenticitySeal, ShopDomain } from '../../../listings/types';
import type { ShopMakerDetails } from '../../../types/shop';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopMakerAuthSectionProps {
  shopDomain: ShopDomain;
  seals?: AuthenticitySeal[];
  makerDetails?: ShopMakerDetails;
}

export const ShopMakerAuthSection: React.FC<ShopMakerAuthSectionProps> = ({
  shopDomain,
  seals,
  makerDetails,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop;

  const isEssentials = shopDomain === 'essentials';
  const validSeals = !isEssentials && Array.isArray(seals)
    ? seals.filter((s) => Boolean(ui.seals[s]))
    : [];

  const hasMakerContent = Boolean(
    makerDetails &&
      (makerDetails.history ||
        makerDetails.owner_name ||
        makerDetails.owner_bio ||
        makerDetails.established_year ||
        makerDetails.return_policy ||
        makerDetails.tip ||
        makerDetails.atmosphere ||
        makerDetails.store_size ||
        makerDetails.crowd_level ||
        makerDetails.has_no_pressure)
  );

  if (validSeals.length === 0 && !hasMakerContent) return null;

  const metaItems = [
    makerDetails?.store_size
      ? {
          label: ui.makerAuth.storeSizeLabel,
          value: ui.makerAuth.storeSizes[makerDetails.store_size] || makerDetails.store_size,
        }
      : null,
    makerDetails?.crowd_level
      ? {
          label: ui.makerAuth.crowdLabel,
          value: ui.makerAuth.crowdLevels[makerDetails.crowd_level] || makerDetails.crowd_level,
        }
      : null,
    makerDetails?.atmosphere
      ? {
          label: ui.makerAuth.atmosphereLabel,
          value: makerDetails.atmosphere,
        }
      : null,
    makerDetails?.has_no_pressure
      ? {
          label: ui.makerAuth.browseStyleLabel,
          value: ui.makerAuth.noPressureTag,
        }
      : null,
  ].filter((x): x is { label: string; value: string } => Boolean(x));

  return (
    <section className="border-y border-[#DFD2BC] py-6 space-y-5">
      <div className="space-y-1">
        <div className="flex items-center gap-2.5">
          {isEssentials ? (
            <Store className="w-5 h-5 text-[#5E6D3B] shrink-0" />
          ) : (
            <Award className="w-5 h-5 text-[#B77431] shrink-0" />
          )}
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#173042]">
            {isEssentials ? ui.makerAuth.titleEssentials : ui.makerAuth.title}
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[#615B52]">
          {isEssentials ? ui.makerAuth.subtitleEssentials : ui.makerAuth.subtitle}
        </p>
      </div>

      {/* Independent Authenticity Seals */}
      {validSeals.length > 0 && (
        <div className="pt-3 border-t border-[#E5D9C5] space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#1F4B34]">
            {ui.makerAuth.verifiedSealsLabel}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {validSeals.map((sealKey) => {
              const sealInfo = ui.seals[sealKey];
              return (
                <div key={sealKey} className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#1F4B34] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-bold text-[#173042]">{sealInfo.name}</div>
                    <p className="text-xs text-[#4C4339] leading-snug mt-0.5">{sealInfo.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Maker Story & Heritage */}
      {makerDetails && (makerDetails.history || makerDetails.owner_name || makerDetails.owner_bio || makerDetails.established_year) && (
        <div className="pt-4 border-t border-[#E5D9C5] space-y-2.5">
          {(makerDetails.owner_name || makerDetails.established_year) && (
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
              {makerDetails.owner_name && (
                <span className="font-bold text-[#173042]">
                  {ui.makerAuth.ownerLabel}: {makerDetails.owner_name}
                </span>
              )}
              {makerDetails.established_year && (
                <span className="text-xs font-semibold text-[#8E5B37] tabular-nums">
                  · {ui.makerAuth.establishedLabel(makerDetails.established_year)}
                </span>
              )}
            </div>
          )}
          {makerDetails.history && (
            <p className="text-sm text-[#3F372E] leading-relaxed">{makerDetails.history}</p>
          )}
          {makerDetails.owner_bio && (
            <p className="text-xs sm:text-sm text-[#615B52] leading-relaxed">{makerDetails.owner_bio}</p>
          )}
        </div>
      )}

      {/* Operational & Store Profile Metadata */}
      {metaItems.length > 0 && (
        <div className="pt-4 border-t border-[#E5D9C5] grid grid-cols-2 sm:grid-cols-4 gap-4">
          {metaItems.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#8E5B37]">
                {item.label}
              </div>
              <div className="text-sm font-semibold text-[#173042]">{item.value}</div>
            </div>
          ))}
        </div>
      )}

      {/* Return Policy & Insider Tip */}
      {makerDetails && (makerDetails.return_policy || makerDetails.tip) && (
        <div className="pt-4 border-t border-[#E5D9C5] grid grid-cols-1 md:grid-cols-2 gap-5">
          {makerDetails.return_policy && (
            <div className="flex items-start gap-2.5">
              <RotateCcw className="w-4 h-4 text-[#173042] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#6A5E52]">
                  {ui.makerAuth.returnPolicyLabel}
                </div>
                <p className="text-xs sm:text-sm text-[#3F372E] mt-1 leading-snug">
                  {makerDetails.return_policy}
                </p>
              </div>
            </div>
          )}

          {makerDetails.tip && (
            <div className="flex items-start gap-2.5">
              <Lightbulb className="w-4 h-4 text-[#B77431] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold uppercase tracking-wider text-[#8E5B37]">
                  {ui.makerAuth.insiderTipLabel}
                </div>
                <p className="text-xs sm:text-sm text-[#3F372E] mt-1 leading-snug">
                  {makerDetails.tip}
                </p>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
