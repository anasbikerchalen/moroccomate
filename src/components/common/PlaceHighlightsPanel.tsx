import React from 'react';
import { Info, Calendar, Sparkles } from 'lucide-react';
import type { AppLanguage } from '../../utils/localeRouting';

export interface QuickFactItem {
  label: string;
  value: string;
}

export interface CulturalScheduleItem {
  day: string;
  time: string;
  event: string;
  price?: string;
  language?: string;
  note?: string;
}

interface PlaceHighlightsPanelProps {
  branchNote?: string;
  quickFacts?: QuickFactItem[];
  culturalSchedule?: CulturalScheduleItem[];
  lang: AppLanguage;
  compact?: boolean;
}

const LABELS: Record<
  AppLanguage,
  {
    quickFacts: string;
    schedule: string;
    day: string;
    time: string;
    event: string;
    price: string;
    language: string;
    branch: string;
  }
> = {
  en: {
    quickFacts: 'At a Glance: Prices, Dress Code & Rules',
    schedule: 'Weekly Cultural & Live Music Schedule',
    day: 'Day',
    time: 'Time',
    event: 'Event',
    price: 'Entry',
    language: 'Language',
    branch: 'Location Note',
  },
  fr: {
    quickFacts: 'En bref : Prix, Tenue & Règles d’accès',
    schedule: 'Programme Culturel & Musique Live',
    day: 'Jour',
    time: 'Horaire',
    event: 'Événement',
    price: 'Tarif',
    language: 'Langue',
    branch: 'Note d’emplacement',
  },
  es: {
    quickFacts: 'En resumen: Precios, Vestimenta y Normas',
    schedule: 'Agenda Cultural y Música en Vivo',
    day: 'Día',
    time: 'Hora',
    event: 'Evento',
    price: 'Entrada',
    language: 'Idioma',
    branch: 'Nota de ubicación',
  },
  de: {
    quickFacts: 'Auf einen Blick: Preise, Dresscode & Regeln',
    schedule: 'Wöchentliches Kultur- & Live-Musik-Programm',
    day: 'Tag',
    time: 'Uhrzeit',
    event: 'Veranstaltung',
    price: 'Eintritt',
    language: 'Sprache',
    branch: 'Standort-Hinweis',
  },
  ar: {
    quickFacts: 'نظرة سريعة: الأسعار، الزي وشروط الدخول',
    schedule: 'البرنامج الثقافي والموسيقى الحية الأسبوعي',
    day: 'اليوم',
    time: 'الوقت',
    event: 'الفعالية',
    price: 'الدخول',
    language: 'اللغة',
    branch: 'ملاحظة الموقع',
  },
};

export const PlaceHighlightsPanel: React.FC<PlaceHighlightsPanelProps> = ({
  branchNote,
  quickFacts,
  culturalSchedule,
  lang,
  compact = false,
}) => {
  const hasFacts = Array.isArray(quickFacts) && quickFacts.length > 0;
  const hasSchedule = Array.isArray(culturalSchedule) && culturalSchedule.length > 0;
  if (!branchNote && !hasFacts && !hasSchedule) return null;

  const t = LABELS[lang] || LABELS.en;

  return (
    <div className={compact ? 'space-y-3 mb-4' : 'space-y-5 mt-8'}>
      {branchNote && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-300/70 bg-amber-50/80 px-4 py-3 text-xs sm:text-sm text-amber-950 leading-relaxed">
          <Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="m-0">
            <strong className="font-bold">{t.branch}:</strong> {branchNote}
          </p>
        </div>
      )}

      {hasFacts && (
        <section className="rounded-2xl border border-[#E8DFCF] bg-[#FFFDF9] p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[#C85A32]" aria-hidden="true" />
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#173042]">
              {t.quickFacts}
            </h3>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickFacts!.map((fact, idx) => (
              <div
                key={`${fact.label}-${idx}`}
                className="rounded-xl border border-[#EFE7DA] bg-[#FAF7F2]/80 px-3.5 py-2.5"
              >
                <dt className="text-[11px] font-bold uppercase tracking-wider text-[#8A6D1F]">
                  {fact.label}
                </dt>
                <dd className="mt-1 text-xs sm:text-sm font-medium text-[#1F241D] leading-snug">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {hasSchedule && (
        <section className="rounded-2xl border border-[#E8DFCF] bg-[#FFFDF9] p-4 sm:p-5">
          <div className="flex items-center gap-2 mb-3">
            <Calendar className="w-4 h-4 text-[#5E6D3B]" aria-hidden="true" />
            <h3 className="font-serif text-base sm:text-lg font-bold text-[#173042]">
              {t.schedule}
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[520px]">
              <thead>
                <tr className="border-b border-[#E8DFCF] text-[11px] uppercase tracking-wider text-[#71685F]">
                  <th className="py-2 pr-3 font-bold">{t.day}</th>
                  <th className="py-2 px-3 font-bold">{t.time}</th>
                  <th className="py-2 px-3 font-bold">{t.event}</th>
                  <th className="py-2 px-3 font-bold">{t.price}</th>
                  <th className="py-2 pl-3 font-bold">{t.language}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F2EAE0]">
                {culturalSchedule!.map((row, idx) => (
                  <tr key={`${row.day}-${row.event}-${idx}`} className="align-top">
                    <td className="py-2.5 pr-3 font-bold text-[#173042] whitespace-nowrap">{row.day}</td>
                    <td className="py-2.5 px-3 font-mono text-[#5E6D3B] whitespace-nowrap">{row.time}</td>
                    <td className="py-2.5 px-3 text-[#29231F]">
                      <span className="font-semibold block">{row.event}</span>
                      {row.note && <span className="text-[11px] text-[#66757D] block mt-0.5">{row.note}</span>}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-[#8A6D1F] whitespace-nowrap">{row.price || '—'}</td>
                    <td className="py-2.5 pl-3 text-[#4A433A]">{row.language || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
