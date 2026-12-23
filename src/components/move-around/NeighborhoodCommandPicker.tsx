import React, { useEffect, useMemo, useState } from 'react';
import { Command } from 'cmdk';
import {
  AirplaneTilt,
  CaretDown,
  Check,
  MagnifyingGlass,
  MapPinLine,
  Train,
  X,
} from '@phosphor-icons/react';
import { cn } from '../../utils/cn';
import {
  getArrivalHubKind,
  getNeighborhoodArtwork,
  TransportGraphicFrame,
} from './transportGraphics';

interface NeighborhoodCommandPickerProps {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
  highlightLabel?: string;
}

export const NeighborhoodCommandPicker: React.FC<NeighborhoodCommandPickerProps> = ({
  label,
  value,
  options,
  onChange,
  highlightLabel,
}) => {
  const [open, setOpen] = useState(false);

  const selectedArt = useMemo(() => getNeighborhoodArtwork(value), [value]);
  const selectedHubKind = selectedArt.hubKind;

  const grouped = useMemo(() => {
    const hubs: string[] = [];
    const medina: string[] = [];
    const modern: string[] = [];
    const outer: string[] = [];

    for (const n of options) {
      const art = getNeighborhoodArtwork(n);
      if (art.districtType === 'Airport & Train Station') hubs.push(n);
      else if (art.districtType === 'Medina Quarter') medina.push(n);
      else if (art.districtType === 'Oasis & Outer District') outer.push(n);
      else modern.push(n);
    }
    return { hubs, medina, modern, outer };
  }, [options]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={open}
        className={cn(
          'group w-full min-h-[60px] flex items-center justify-between gap-3 py-2 px-1 text-left cursor-pointer border-b-2 transition-colors',
          selectedHubKind === 'airport'
            ? 'border-[#C85A32]/60 hover:border-[#C85A32]'
            : selectedHubKind === 'train-station'
              ? 'border-[#1F4B34]/60 hover:border-[#1F4B34]'
              : 'border-[#173042]/20 hover:border-[#C85A32]'
        )}
      >
        <div className="flex items-center gap-3 min-w-0">
          {selectedHubKind === 'airport' ? (
            <div className="w-11 h-11 rounded-xl bg-[#FDF0EA] border border-[#E5B8A6] flex items-center justify-center shrink-0">
              <AirplaneTilt weight="duotone" className="w-6 h-6 text-[#C85A32]" />
            </div>
          ) : selectedHubKind === 'train-station' ? (
            <div className="w-11 h-11 rounded-xl bg-[#EDF5F0] border border-[#B9D3C3] flex items-center justify-center shrink-0">
              <Train weight="duotone" className="w-6 h-6 text-[#1F4B34]" />
            </div>
          ) : (
            <TransportGraphicFrame
              src={selectedArt.src}
              alt={value}
              className="w-11 h-11 rounded-full border border-[#DFD2BC] shrink-0"
            />
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#8E5B37]">
                {label}
              </span>
              {selectedHubKind && (
                <span
                  className={cn(
                    'text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded',
                    selectedHubKind === 'airport'
                      ? 'bg-[#FDF0EA] text-[#B24D27] border border-[#E5B8A6]'
                      : 'bg-[#EDF5F0] text-[#1F4B34] border border-[#B9D3C3]'
                  )}
                >
                  {selectedHubKind === 'airport' ? 'Airport' : 'Train Hub'}
                </span>
              )}
            </div>
            <span className="block font-display text-xl sm:text-2xl font-semibold text-[#173042] truncate group-hover:text-[#C85A32] transition-colors">
              {value}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0 text-xs font-semibold text-[#625950]">
          {highlightLabel && (
            <span className="hidden xl:inline">{highlightLabel}</span>
          )}
          <CaretDown weight="bold" className="w-4 h-4 text-[#173042] group-hover:translate-y-0.5 transition-transform" />
        </div>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 bg-[#142333]/50 backdrop-blur-[2px] flex items-start sm:items-center justify-center p-3 sm:p-6 pt-14"
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`Select ${label} neighborhood or transport hub`}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFDF9] border border-[#DFD2BC] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label={`Search ${label}`} className="w-full">
              <div className="flex items-center gap-2.5 border-b border-[#E5D9C5] px-4 py-3 bg-[#FAF7F2]">
                <MagnifyingGlass weight="bold" className="w-4 h-4 text-[#C85A32] shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="Type a quarter, airport, or train station..."
                  className="flex-1 bg-transparent text-sm font-medium text-[#173042] placeholder:text-[#8E8174] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close selector"
                  className="w-8 h-8 rounded-full hover:bg-[#EDE1CF] flex items-center justify-center text-[#625950] cursor-pointer"
                >
                  <X weight="bold" className="w-4 h-4" />
                </button>
              </div>

              <Command.List className="max-h-[420px] overflow-y-auto p-2 space-y-2">
                <Command.Empty className="py-8 text-center text-sm text-[#625950]">
                  No matching quarter, airport, or train station found.
                </Command.Empty>

                {/* Featured Airport & Train Station Hubs */}
                {grouped.hubs.length > 0 && (
                  <Command.Group
                    heading="Airport & Train Station"
                    className="rounded-xl border border-[#E5D9C5] bg-[#FAF3EA]/70 p-1.5 [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-[0.14em] [&_[cmdk-group-heading]]:text-[#C85A32]"
                  >
                    {grouped.hubs.map((n) => {
                      const isCurrent = n === value;
                      const hubKind = getArrivalHubKind(n);
                      const art = getNeighborhoodArtwork(n);
                      const isAirport = hubKind === 'airport';
                      return (
                        <Command.Item
                          key={n}
                          value={`${n} ${isAirport ? 'airport flight rak aerport' : 'train station gare oncf rail'}`}
                          onSelect={() => {
                            onChange(n);
                            setOpen(false);
                          }}
                          className={cn(
                            'flex items-center justify-between gap-3 px-2.5 py-2.5 rounded-lg text-sm cursor-pointer transition-colors mb-1 last:mb-0 border',
                            isCurrent
                              ? isAirport
                                ? 'bg-[#FDF0EA] border-[#C85A32]/50 font-bold text-[#173042]'
                                : 'bg-[#EDF5F0] border-[#1F4B34]/50 font-bold text-[#173042]'
                              : 'bg-[#FFFDF9] border-[#E8DAC5] text-[#173042] aria-selected:bg-[#F6EFE3] data-[selected=true]:bg-[#F6EFE3]'
                          )}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={cn(
                                'w-9 h-9 rounded-lg flex items-center justify-center shrink-0 border',
                                isAirport
                                  ? 'bg-[#FDF0EA] border-[#E5B8A6] text-[#C85A32]'
                                  : 'bg-[#EDF5F0] border-[#B9D3C3] text-[#1F4B34]'
                              )}
                            >
                              {isAirport ? (
                                <AirplaneTilt weight="duotone" className="w-5 h-5" />
                              ) : (
                                <Train weight="duotone" className="w-5 h-5" />
                              )}
                            </span>
                            <div className="min-w-0">
                              <span className="block font-bold text-[#173042] truncate">
                                {n}
                              </span>
                              <span className="block text-[11px] text-[#625950] truncate">
                                {art.shortCue}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span
                              className={cn(
                                'text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded',
                                isAirport
                                  ? 'bg-[#FDF0EA] text-[#B24D27] border border-[#E5B8A6]'
                                  : 'bg-[#EDF5F0] text-[#1F4B34] border border-[#B9D3C3]'
                              )}
                            >
                              {isAirport ? 'Airport' : 'Train'}
                            </span>
                            {isCurrent && (
                              <Check weight="bold" className="w-4 h-4 text-[#1F4B34]" />
                            )}
                          </div>
                        </Command.Item>
                      );
                    })}
                  </Command.Group>
                )}

                {[
                  { title: 'Medina & Historic Gates', items: grouped.medina },
                  { title: 'Modern Boulevards & Gardens', items: grouped.modern },
                  { title: 'Oasis & Outer Districts', items: grouped.outer },
                ].map(
                  (section) =>
                    section.items.length > 0 && (
                      <Command.Group
                        key={section.title}
                        heading={section.title}
                        className="[&_[cmdk-group-heading]]:px-2.5 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-bold [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wider [&_[cmdk-group-heading]]:text-[#8E5B37]"
                      >
                        {section.items.map((n) => {
                          const isCurrent = n === value;
                          const art = getNeighborhoodArtwork(n);
                          return (
                            <Command.Item
                              key={n}
                              value={n}
                              onSelect={() => {
                                onChange(n);
                                setOpen(false);
                              }}
                              className={cn(
                                'flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-sm cursor-pointer transition-colors aria-selected:bg-[#F6EFE3] data-[selected=true]:bg-[#F6EFE3]',
                                isCurrent ? 'font-bold text-[#173042]' : 'text-[#3F372E]'
                              )}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <MapPinLine
                                  weight={isCurrent ? 'fill' : 'duotone'}
                                  className={cn(
                                    'w-4 h-4 shrink-0',
                                    isCurrent ? 'text-[#C85A32]' : 'text-[#71685F]'
                                  )}
                                />
                                <span className="truncate">{n}</span>
                                <span className="text-[11px] text-[#7A6F64] truncate">
                                  · {art.shortCue}
                                </span>
                              </div>
                              {isCurrent && (
                                <Check weight="bold" className="w-4 h-4 text-[#1F4B34] shrink-0" />
                              )}
                            </Command.Item>
                          );
                        })}
                      </Command.Group>
                    )
                )}
              </Command.List>
            </Command>
          </div>
        </div>
      )}
    </>
  );
};

export default NeighborhoodCommandPicker;
