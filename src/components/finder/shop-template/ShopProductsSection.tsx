import React from 'react';
import { ShoppingBag } from 'lucide-react';
import type { ShopDomain } from '../../../listings/types';
import { ProductCategory } from '../../../types/shop';
import { ShopIcon } from './ShopIcon';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';

interface ShopProductsSectionProps {
  categories: ProductCategory[];
  shopDomain?: ShopDomain;
  title?: string;
  subtitle?: string;
}

export const ShopProductsSection: React.FC<ShopProductsSectionProps> = ({
  categories,
  shopDomain = 'artisan',
  title,
  subtitle,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang).shop.sections;

  if (!Array.isArray(categories) || categories.length === 0) return null;

  const resolvedTitle = title || ui.productsTitle;
  const resolvedSubtitle =
    subtitle ||
    (shopDomain === 'essentials'
      ? ui.productsSubtitleEssentials
      : ui.productsSubtitleArtisan);

  const gridColsClass =
    categories.length === 1
      ? 'grid-cols-1 max-w-xs'
      : categories.length === 2
        ? 'grid-cols-2'
        : categories.length === 3
          ? 'grid-cols-2 sm:grid-cols-3'
          : categories.length === 4 || categories.length === 7 || categories.length === 8
            ? 'grid-cols-2 sm:grid-cols-4'
            : categories.length === 6
              ? 'grid-cols-2 sm:grid-cols-3'
              : 'grid-cols-2 sm:grid-cols-3 md:grid-cols-5';

  return (
    <section className="mm-tactile-card !rounded-2xl p-6 sm:p-7">
      {/* Section Header */}
      <div className="flex items-start gap-3.5 mb-5">
        <div className="mm-icon-tile !w-9 !h-9 !rounded-xl bg-[#EEF2E6] border border-[#D4DEC2] text-[#5E6D3B] shrink-0">
          <ShoppingBag className="w-5 h-5 stroke-[1.75]" />
        </div>
        <div>
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#1F241D]">
            {resolvedTitle}
          </h2>
          {resolvedSubtitle && (
            <p className="text-xs sm:text-sm text-[#615B52] mt-0.5">
              {resolvedSubtitle}
            </p>
          )}
        </div>
      </div>

      {/* Dynamic Product Categories Grid */}
      <div className={`grid ${gridColsClass} gap-3.5`}>
        {categories.map((category) => (
          <div
            key={category.id}
            className="group flex flex-col items-center justify-center rounded-xl border border-[#E6DCCB] bg-[#FAF7F2] p-4 text-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#5E6D3B] hover:bg-[#EEF2E6]/65 hover:shadow-xs cursor-default"
            title={category.description}
          >
            {/* Category Icon */}
            <div className="mb-2.5 flex h-14 w-14 items-center justify-center transition-transform group-hover:scale-108">
              <ShopIcon name={category.icon || category.id} size={42} />
            </div>

            {/* Category Name */}
            <span className="text-xs sm:text-sm font-semibold capitalize text-[#1F241D] leading-tight">
              {category.name}
            </span>

            {/* Optional subtle descriptor */}
            {category.description && (
              <span className="mt-1 text-[10px] text-[#615B52] line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity">
                {category.description}
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};
