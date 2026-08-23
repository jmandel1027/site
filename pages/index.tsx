import type { NextPage } from 'next';

import Navigation from '../src/components/Navigation';
import Section from '../src/components/Section';
import Colophon from '../src/components/Colophon';
import About from '../src/components/About';
import Work from '../src/components/Work';
import Fade from '../src/components/Base/Fade';

const work = true;

const Home: NextPage = () => (
  <div className="max-w-full">
    <Fade>
      <Navigation />
    </Fade>
    <Fade>
      <div className="flex min-w-0">
        <Section title="about" />
        <About />
      </div>
    </Fade>
    {work ? (
      <div className="flex min-w-0">
        <Section title="work" />
        <Work />
      </div>
    ) : null}
    <Fade>
      <div className="flex min-w-0">
        <Section title="colophon" />
        <Colophon />
      </div>
    </Fade>
  </div>
);

export default Home;
