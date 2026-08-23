import React from 'react';

/*
 * Label column. min-width = widest label ("colophon") + horizontal padding, per
 * regime: <640px 71+32, 640–768px 71+64, >768px 125+64. The 1/8 width alone is
 * narrower than that below ~1650px and the text would spill into the content.
 */
const Section = ({ title }: { title: string }) => (
  <div className="min-w-[103px] sm:min-w-[135px] wide:min-w-[189px] w-2/8 sm:w-1/8 p-4 sm:p-8">
    <div className="block text-white pb-[5px] font-[Inter] font-medium text-[28px] leading-[36px] narrow:text-[16px] narrow:leading-[24px] narrow:pb-0">
      {title}
    </div>
  </div>
);

export default Section;
