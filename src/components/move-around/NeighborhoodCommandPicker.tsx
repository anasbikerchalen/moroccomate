import React, { useEffect, useMemo, useState } from 'react';
import { Command } from 'cmdk';
import {
  CaretDown,
  Check,
  MagnifyingGlass,
  MapPinLine,
  X,
} from '@phosphor-icons/react';
import { cn } from '../../utils/cn';
import { getNeighborhoodArtwork, TransportGraphicFrame } from './transportGraphics';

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

  const grouped = useMemo(() => {
    const medina: string[] = [];
    const modern: string[] = [];
    const outer: string[] = [];

    for (const n of options) {
      const art = getNeighborhoodArtwork(n);
      if (art.districtType === 'Medina Quarter') medina.push(n);
      else if (art.districtType === 'Oasis & Outer District') outer.push(n);
      else modern.push(n);
    }
    return { medina, modern, outer };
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
        className="group w-full min-h-[60px] flex items-center justify-between gap-3 py-2 px-1 text-left cursor-pointer border-b-2 border-[#173042]/20 hover:border-[#C85A32] transition-colors"
      >
        <div className="flex items-center gap-3 min-w-0">
          <TransportGraphicFrame
            src={selectedArt.src}
            alt={value}
            className="w-11 h-11 rounded-full border border-[#DFD2BC] shrink-0"
          />
          <div className="min-w-0">
            <span className="block text-[11px] font-bold tracking-[0.14em] uppercase text-[#8E5B37]">
              {label}
            </span>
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
          aria-label={`Select ${label} neighborhood`}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-[#FFFDF9] border border-[#DFD2BC] shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Command label={`Search ${label} neighborhood`} className="w-full">
              <div className="flex items-center gap-2.5 border-b border-[#E5D9C5] px-4 py-3 bg-[#FAF7F2]">
                <MagnifyingGlass weight="bold" className="w-4 h-4 text-[#C85A32] shrink-0" />
                <Command.Input
                  autoFocus
                  placeholder="Type a Marrakech quarter (Guéliz, Mellah, Majorelle...)"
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

              <Command.List className="max-h-[340px] overflow-y-auto p-2">
                <Command.Empty className="py-8 text-center text-sm text-[#625950]">
                  No matching Marrakech quarter found.
                </Command.Empty>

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
