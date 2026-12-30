import React from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { localizeNavPath, useAppLanguage } from '../../utils/localeRouting';

/**
 * Drop-in replacement for React Router <Link> that preserves the active
 * language URL prefix (/fr, /es, /de, /ar) for localized routes while keeping
 * English-only /things/... and untranslated /place/... routes at root.
 */
export const LocalizedLink: React.FC<LinkProps> = ({ to, ...rest }) => {
  const lang = useAppLanguage();
  const resolvedTo = typeof to === 'string' ? localizeNavPath(to, lang) : to;
  return <Link to={resolvedTo} {...rest} />;
};

export default LocalizedLink;
