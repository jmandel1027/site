import React from 'react';

import TextLink from '../Navigation/TextLink';
import AboutType from './AboutType';
import Fade from '../Base/Fade';

const About = () => (
  <div className="min-w-0 w-6/8 sm:w-7/8 p-2 pl-4 pt-4 sm:p-4 sm:pl-8 sm:pt-8">
    <Fade>
      <AboutType>
        Currently:
        <br />
        <br />
        Building radically affordable credit infrastructure at <Fade><TextLink href="https://kikoff.com">Kikoff</TextLink></Fade><br />
        <br />
        Previously:
        <br />
        <br />
        Building high scale CI/CD infrastructure at <Fade><TextLink href="https://block.xyz">Block</TextLink></Fade><br />
        Indexing the fabric of the built environment at <Fade><TextLink href="https://www.handoff.ai">Handoff</TextLink></Fade><br />
        Implementing industrial robotic assembly lines for construction at <Fade><TextLink href="https://toggle.is">Toggle</TextLink></Fade><br />
        Paving the way for data driven urbanism with <Fade><TextLink href="https://numina.co">Numina</TextLink></Fade><br />
        Investigating geospatial blockchain applications with <Fade><TextLink href="https://foam.space">FOAM</TextLink></Fade><br />
        Researching urban climate resiliency at the <Fade><TextLink href="https://urbansystemslab.com">Urban Systems Lab</TextLink></Fade><br />
        Teaching kids creative coding at the <Fade><TextLink href="https://ryeartscenter.org">Rye Arts Center</TextLink></Fade><br />
        <br />
        School of Art + Design at Purchase College <br />
        B.S. in Visual Arts and Mathematics <br />
        <br />
        <Fade>
          <TextLink href="https://attachments.are.na/41439146/7db1ee7248ab73ee98b2fd853ebf3946.pdf?1764352895">
            Resumé
          </TextLink>
        </Fade>
        <br />
        <br />
      </AboutType>
    </Fade>
  </div>
);

export default About;
