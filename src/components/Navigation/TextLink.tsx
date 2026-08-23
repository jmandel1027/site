import React from 'react';

/*
 * Underlined text link used by the nav, About, and Colophon.
 * No color or font-family is set on purpose: the global `a:link { color: inherit }`
 * always outranked the old link color, and the old font-family rule was malformed
 * and never applied, so links have always inherited both from their container.
 */
const TextLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <a
    href={href}
    className="inline-block pb-[5px] underline decoration-[#0000ee] font-medium text-[28px] [transition:color_.5s] hover:text-[#f00] narrow:text-[16px] narrow:pb-0"
  >
    {children}
  </a>
);

export default TextLink;
