import React from 'react';

import NavigationTitle from './NavigationTitle';
import Fade from '../Base/Fade';

const Navigation = () => (
  <div className="flex min-w-0 w-full">
    <div className="min-w-0 w-1/4 sm:w-full pt-4 pb-4 pl-4 sm:pt-8 sm:pb-8 sm:pl-8">
      <Fade>
        <NavigationTitle />
      </Fade>
    </div>
  </div>
);

export default Navigation;
