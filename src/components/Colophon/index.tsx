import React from 'react';

import TextLink from '../Navigation/TextLink';
import AboutType from '../About/AboutType';
import Social from '../Social';

const Colophon = () => (
  <div className="min-w-0 w-6/8 sm:w-7/8 p-2 pl-4 pt-4 sm:p-4 sm:pl-8 sm:pt-8">
    <AboutType>
      set with &nbsp;
      <TextLink href="https://rsms.me/inter/">
        Inter
      </TextLink>
      <br />
      built with &nbsp;
      <TextLink href="https://nextjs.org/">
        Next
      </TextLink>
      <br />
      hosted with &nbsp;
      <TextLink href="https://vercel.com">
        Vercel
      </TextLink>
      <br />
      part of a &nbsp;
      <TextLink href="https://webring.xxiivv.com/">
        Webring
      </TextLink>
    </AboutType>
    <br />
    <br />
    <Social />
  </div>
);

export default Colophon;
