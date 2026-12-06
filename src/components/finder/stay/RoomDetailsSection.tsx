import React from 'react';
import { Bed, Bath, Eye, Users, Maximize2, ExternalLink } from 'lucide-react';
import { RoomDetails } from '../../../types/stay';
import { useAppLanguage } from '../../../utils/localeRouting';
import { getPlaceUiCopy } from '../../../data/placeUiI18n';
import { getStayPriceMad } from '../../../engine/stayAdapter';
import { formatStayDualPrice, trackStayAffiliateClick } from '../../../utils/stayAffiliate';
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
  const roomList = Array.isArray(rooms) && rooms.length > 0 ? rooms : room ? [room] : [];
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

  return (
    <section className="mb-12 w-full">
      <h2 className="mb-4 font-serif text-2xl font-bold tracking-tight text-[#1c1917]">
        {ui.stay.rooms.title}
      </h2>

      <div className="space-y-4">
        {roomList.map((currentRoom, idx) => {
          const formattedBeds =
            Array.isArray(currentRoom.beds) && currentRoom.beds.length > 0
              ? currentRoom.beds.map((b) => formatOneBed(b.quantity, b.bed_type)).join(', ')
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
            <div
              key={`${currentRoom.room_name}-${idx}`}
              className="overflow-hidden rounded-xl border border-[#e8dfcf] bg-[#fdfbf7] p-5 sm:p-6 shadow-xs"
            >
              {/* Top summary row: Bed Icon + Room Title + Price & Stay22 CTA */}
              <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-[#53412d]/10 text-[#3b2d1d]">
                    <Bed className="w-6 h-6 text-[#3b2d1d]" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-[#1c1917]">
                        {currentRoom.room_name}
                      </h3>
                      {currentRoom.room_size_sqm && (
                        <span className="inline-flex items-center gap-1 rounded-md border border-[#e2d6c3] bg-white px-2 py-0.5 text-xs font-semibold text-[#5b4d3e] tabular-nums">
                          <Maximize2 className="w-3 h-3 text-[#7e6f5e]" />
                          {ui.stay.rooms.sizeSqm(currentRoom.room_size_sqm)}
                        </span>
                      )}
                      {currentRoom.urgent_text && (
                        <span className="inline-flex items-center rounded-md border border-amber-300 bg-amber-50 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                          {currentRoom.urgent_text}
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm text-[#736554]">
                      {formattedBeds}
                    </p>
                  </div>
                </div>

                {/* Price + Check live rate CTA */}
                <div className="flex flex-wrap items-center justify-between sm:justify-end gap-3 pt-3 sm:pt-0 border-t border-[#ece4d6] sm:border-t-0 shrink-0">
                  {primaryMad && (
                    <div className="text-start sm:text-end">
                      <div className="text-base sm:text-lg font-extrabold text-[#142333] tabular-nums leading-tight">
                        {primaryMad}{' '}
                        {secondaryEur && (
                          <span className="text-xs font-semibold text-[#6b5e50] tabular-nums">
                            ({secondaryEur})
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-[#7e6f5e]">
                        {ui.stay.rooms.indicativePerNight}
                      </div>
                    </div>
                  )}

                  {affiliateBookingUrl && (() => {
                    const isBookingCom = affiliateBookingUrl.toLowerCase().includes('booking.com');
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
                          'inline-flex min-h-[40px] items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-bold text-white shadow-xs transition-all active:scale-98 whitespace-nowrap',
                          isBookingCom
                            ? 'bg-[#006CE4] hover:bg-[#0055B8]'
                            : 'bg-[#C85A32] hover:bg-[#B24B26]'
                        )}
                      >
                        {isBookingCom && <BookingComIcon className="w-5 h-5 shrink-0" withBorder />}
                        <span>{ui.stay.rooms.checkRate}</span>
                        <ExternalLink className="w-3.5 h-3.5 opacity-90 shrink-0" />
                      </a>
                    );
                  })()}
                </div>
              </div>

              {/* 4 Attributes Grid with distinct icons */}
              <div className="grid grid-cols-2 gap-4 border-t border-[#ece4d6] pt-5 sm:grid-cols-4 sm:gap-6">
                {/* 1. Bed */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-[#53412d]">
                    <Bed className="w-5 h-5 text-[#53412d]" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#7e6f5e]">
                      {ui.stay.rooms.bedLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#1c1917]">
                      {formattedBeds}
                    </span>
                  </div>
                </div>

                {/* 2. Bathroom */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-[#53412d]">
                    <Bath className="w-5 h-5 text-[#53412d]" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#7e6f5e]">
                      {ui.stay.rooms.bathroomLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#1c1917]">
                      {bathroomDisplay}
                    </span>
                  </div>
                </div>

                {/* 3. View */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-[#53412d]">
                    <Eye className="w-5 h-5 text-[#53412d]" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#7e6f5e]">
                      {ui.stay.rooms.viewLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#1c1917]">
                      {viewDisplay}
                    </span>
                  </div>
                </div>

                {/* 4. Sleeps */}
                <div className="flex items-start gap-3">
                  <div className="mt-0.5 text-[#53412d]">
                    <Users className="w-5 h-5 text-[#53412d]" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#7e6f5e]">
                      {ui.stay.rooms.sleepsLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-medium text-[#1c1917] tabular-nums">
                      {currentRoom.max_guests} {currentRoom.max_guests === 1 ? ui.stay.rooms.guestSingular : ui.stay.rooms.guestPlural}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
