import React from 'react';
import { ActivityIcon } from './ActivityIcon';

interface ActivityCardProps {
  icon?: string;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Shared warm card shell used by every section of the Things To Do page:
 * white background, thin border, rounded corners, generous padding.
 */
export const ActivityCard: React.FC<ActivityCardProps> = ({ icon, title, subtitle, children, className = '' }) => {
  return (
    <section className={`mm-tactile-card !rounded-2xl p-6 sm:p-7 ${className}`}>
      {/* Header */}
      <div className="flex items-start gap-3.5 mb-5">
        {icon && (
          <div className="mm-icon-tile !w-9 !h-9 !rounded-xl bg-[#EEF2E6] border border-[#D4DEC2] text-[#5E6D3B] shrink-0">
            <ActivityIcon name={icon} className="w-5 h-5" />
          </div>
        )}
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1F241D]">{title}</h2>
          {subtitle && <p className="text-xs sm:text-sm text-[#615B52] mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {children}
    </section>
  );
};