import React from 'react';
import dynamic from 'next/dynamic';
import type p5Types from 'p5';

type WorkItemProps = {
  href: string,
  img: string,
  title: string,
  medium: string,
  processing: boolean,
  setup?: (p5: p5Types, canvasParentRef: Element) => void,
  draw?: (p5: p5Types) => void,
  windowResized?: (p5: p5Types) => void,
}

const Processing = dynamic(() => import('./P5Sketch'), {
  loading: () => <p>Loading...</p>,
  ssr: false,
});

const WorkItems = ({
  img,
  title,
  medium,
  processing,
  setup,
  draw,
  windowResized,
}: WorkItemProps) => (
  <div className="sketch-container min-w-0">
    {processing && setup ? (
      <Processing setup={setup} draw={draw} windowResized={windowResized} />
    ) : (
      // eslint-disable-next-line @next/next/no-img-element -- plain <img> keeps the original inline layout; next/image would change the markup
      <img src={img} alt={title} className="block min-w-0 max-w-full h-auto" />
    )}
    <div className="min-w-0 pt-2">
      <p className="inline-block bg-black font-medium text-[28px] text-white m-0 narrow:leading-[24px] narrow:text-[20px]">
        {title}
      </p>
    </div>
    <div className="min-w-0">
      <h1 className="inline-block text-white font-medium text-[22px] narrow:text-[16px]">
        {medium}
      </h1>
    </div>
  </div>
);

export default WorkItems;
