import React from 'react';

// Body copy block shared by About and Colophon.
const AboutType = ({ children }: { children: React.ReactNode }) => (
  <div className="bg-black font-[Inter] no-underline leading-[36px] text-[28px] font-light text-white m-0 narrow:text-[16px] narrow:leading-[24px]">
    {children}
  </div>
);

export default AboutType;
