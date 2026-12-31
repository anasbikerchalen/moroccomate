import React, { useEffect, useState } from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import {
  ArrowUpRight,
  ArrowsOutSimple,
  Bathtub,
  Bed,
  Eye,
  UsersThree,
} from '@phosphor-icons/react';
import { RoomDetails } from '../../../types/stay';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { getStayPriceMad } from '../../../engine/stayAdapter';
import {
  formatStayDualPrice,
  trackStayAffiliateClick,
} from '../../../utils/stayAffiliate';
import { BookingComIcon } from '../BookingComLogo';
import { cn } from '../../../utils/cn';

interface RoomDetailsSectionProps {
  room: RoomDetails;
  rooms?: RoomDetails[];
  affiliateBookingUrl?: string;
  stayId?: string;
  stayName?: string;
  city?: string;
  fallbackPriceEur?: number;
}

export const RoomDetailsSection: React.FC<RoomDetailsSectionProps> = ({
  room,
  rooms,
  affiliateBookingUrl,
  stayId,
  stayName,
  city,
  fallbackPriceEur,
}) => {
  const lang = useAppLanguage();
  const ui = getPlaceUiCopy(lang);
  const roomList =
    Array.isArray(rooms) && rooms.length > 0 ? rooms : room ? [room] : [];

  const [activeTab, setActiveTab] = useState<string>('room-0');

  useEffect(() => {
    setActiveTab('room-0');
  }, [stayId, roomList.length]);

  if (roomList.length === 0) return null;

  const formatOneBed = (quantity: number, bedType: string) => {
    const label = ui.stay.rooms.bedTypes[bedType] || bedType;
    if (bedType === 'Sofa Bed') {
      return `${quantity} × ${label}`;
    }
    if (lang === 'fr' || lang === 'es' || lang === 'ar') {
      return `${quantity} × ${ui.stay.rooms.bedWord} ${label}`;
    }
    if (lang === 'de') {
      const compound = ['Double', 'Single', 'Bunk', 'Twin'].includes(bedType)
        ? `${label}${ui.stay.rooms.bedWord}`
        : `${label}-${ui.stay.rooms.bedWord}`;
      return `${quantity} × ${compound}`;
    }
    return `${quantity} × ${label} ${ui.stay.rooms.bedWord}`;
  };

  const renderRoomFolio = (currentRoom: RoomDetails, idx: number) => {
    const formattedBeds =
      Array.isArray(currentRoom.beds) && currentRoom.beds.length > 0
        ? currentRoom.beds
            .map((b) => formatOneBed(b.quantity, b.bed_type))
            .join(', ')
        : formatOneBed(1, 'Double');

    const bathroomDisplay =
      currentRoom.bathroom_label ||
      (currentRoom.bathroom_type === 'private'
        ? ui.stay.rooms.privateBathroom
        : currentRoom.bathroom_type === 'shared'
          ? ui.stay.rooms.sharedBathroom
          : ui.stay.rooms.noPrivateBathroom);

    const viewDisplay =
      currentRoom.view_label ||
      ui.stay.rooms.views[String(currentRoom.view_type || '').toLowerCase()] ||
      ui.stay.rooms.views.courtyard;

    const roomEur = currentRoom.room_price_eur || fallbackPriceEur || 0;
    const roomMad = roomEur > 0 ? getStayPriceMad(roomEur) : 0;
    const { primaryMad, secondaryEur } = formatStayDualPrice(roomEur, roomMad);

    return (
      <div className="space-y-5 pt-2">
        {/* Top Row: Room Name + Size/Urgency + Price & Booking CTA */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#173042]">
                {currentRoom.room_name}
              </h3>
              {currentRoom.room_size_sqm && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#6A5E52] tabular-nums">
                  <ArrowsOutSimple
                    weight="duotone"
                    className="w-3.5 h-3.5 text-[#8E5B37]"
                  />
                  {ui.stay.rooms.sizeSqm(currentRoom.room_size_sqm)}
                </span>
              )}
              {currentRoom.urgent_text && (
                <span className="text-xs font-bold text-[#C85A32]">
                  · {currentRoom.urgent_text}
                </span>
              )}
            </div>
            <p className="text-sm text-[#4C4339]">{formattedBeds}</p>
          </div>

          <div className="flex flex-wrap items-center justify-between sm:justify-end gap-4 shrink-0">
            {primaryMad && (
              <div className="text-start sm:text-end tabular-nums">
                <div className="font-display text-2xl sm:text-[26px] font-bold text-[#173042] leading-none">
                  {primaryMad}{' '}
                  {secondaryEur && (
                    <span className="font-sans text-xs font-semibold text-[#6A5E52]">
                      ({secondaryEur})
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[#7A6F64] mt-1">
                  {ui.stay.rooms.indicativePerNight}
                </div>
              </div>
            )}

            {affiliateBookingUrl &&
              (() => {
                const isBookingCom = affiliateBookingUrl
                  .toLowerCase()
                  .includes('booking.com');
                return (
                  <a
                    href={affiliateBookingUrl}
                    target="_blank"
                    rel="sponsored noopener noreferrer"
                    onClick={() => {
                      if (stayId && stayName && city) {
                        trackStayAffiliateClick({
                          stayId,
                          stayName,
                          city,
                          placement: `stay_room_${idx + 1}`,
                          url: affiliateBookingUrl,
                        });
                      }
                    }}
                    className={cn(
                      'inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition-all active:scale-98 whitespace-nowrap',
                      isBookingCom
                        ? 'bg-[#006CE4] hover:bg-[#0055B8]'
                        : 'bg-[#C85A32] hover:bg-[#B24B26]'
                    )}
                  >
                    {isBookingCom && (
                      <BookingComIcon className="w-5 h-5 shrink-0" withBorder />
                    )}
                    <span>{ui.stay.rooms.checkRate}</span>
                    <ArrowUpRight weight="bold" className="w-3.5 h-3.5 shrink-0" />
                  </a>
                );
              })()}
          </div>
        </div>

        {/* Hairline 4-Column Specification Strip */}
        <dl className="grid grid-cols-2 sm:grid-cols-4 gap-y-4 gap-x-6 border-t border-[#E5D9C5] pt-4 sm:divide-x sm:divide-[#EFE7D9]">
          <div className="flex items-start gap-2.5 sm:pr-4">
            <Bed
              weight="duotone"
              className="w-5 h-5 text-[#8E5B37] shrink-0 mt-0.5"
            />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
                {ui.stay.rooms.bedLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#173042]">
                {formattedBeds}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 sm:px-4">
            <Bathtub
              weight="duotone"
              className="w-5 h-5 text-[#1F4B34] shrink-0 mt-0.5"
            />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
                {ui.stay.rooms.bathroomLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#173042]">
                {bathroomDisplay}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 sm:px-4">
            <Eye
              weight="duotone"
              className="w-5 h-5 text-[#C85A32] shrink-0 mt-0.5"
            />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
                {ui.stay.rooms.viewLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#173042]">
                {viewDisplay}
              </dd>
            </div>
          </div>

          <div className="flex items-start gap-2.5 sm:pl-4">
            <UsersThree
              weight="duotone"
              className="w-5 h-5 text-[#173042] shrink-0 mt-0.5"
            />
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-[#6A5E52]">
                {ui.stay.rooms.sleepsLabel}
              </dt>
              <dd className="mt-0.5 text-sm font-medium text-[#173042] tabular-nums">
                {currentRoom.max_guests}{' '}
                {currentRoom.max_guests === 1
                  ? ui.stay.rooms.guestSingular
                  : ui.stay.rooms.guestPlural}
              </dd>
            </div>
          </div>
        </dl>
      </div>
    );
  };

  return (
    <section className="mm-tactile-card !rounded-3xl p-6 sm:p-8 shadow-[0_16px_38px_-14px_rgba(44,34,22,0.14)] w-full space-y-5">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#173042]">
          {ui.stay.rooms.title}
        </h2>
        {roomList.length > 1 && (
          <span className="text-xs font-medium text-[#6A5E52] tabular-nums">
            {roomList.length} room options
          </span>
        )}
      </div>

      {roomList.length > 1 ? (
        <Tabs.Root value={activeTab} onValueChange={setActiveTab} className="space-y-4">
          <Tabs.List
            aria-label="Room categories"
            className="flex overflow-x-auto border-b border-[#E5D9C5] gap-x-6"
          >
            {roomList.map((r, idx) => {
              const roomEur = r.room_price_eur || fallbackPriceEur || 0;
              const roomMad = roomEur > 0 ? getStayPriceMad(roomEur) : 0;
              const { primaryMad } = formatStayDualPrice(roomEur, roomMad);
              return (
                <Tabs.Trigger
                  key={`tab-room-${idx}`}
                  value={`room-${idx}`}
                  className={cn(
                    'min-h-[46px] pb-2.5 pt-1 text-left transition-colors cursor-pointer shrink-0 border-b-2 focus:outline-none',
                    'border-transparent text-[#625950] hover:text-[#173042]',
                    'data-[state=active]:border-[#C85A32] data-[state=active]:text-[#173042]'
                  )}
                >
                  <span className="block text-sm font-bold whitespace-nowrap">
                    {r.room_name}
                  </span>
                  {primaryMad && (
                    <span className="block text-[11px] font-medium text-[#8E5B37] tabular-nums whitespace-nowrap">
                      {primaryMad}
                    </span>
                  )}
                </Tabs.Trigger>
              );
            })}
          </Tabs.List>

          {roomList.map((r, idx) => (
            <Tabs.Content
              key={`panel-room-${idx}`}
              value={`room-${idx}`}
              forceMount
              className="focus:outline-none data-[state=closed]:hidden"
            >
              {renderRoomFolio(r, idx)}
            </Tabs.Content>
          ))}
        </Tabs.Root>
      ) : (
        renderRoomFolio(roomList[0], 0)
      )}
    </section>
  );
};
