import React from 'react';

import { setupClock, drawClock, windowResized } from './ClockSketch';
import WorkItem from './WorkItem';

const data = [
    {
        href: "/work?query=kikoff",
        img: "/images/Kikoff.jpg",
        title: "Kikoff",
        medium: "Engineering",
        processing: false,
    },
    {
        href: "/work?query=block",
        img: "/images/Block.jpg",
        title: "Block",
        medium: "Engineering",
        processing: false,
    },
    {
        href: "/work?query=handoff",
        img: "/images/Handoff.jpg",
        title: "Handoff",
        medium: "Engineering",
        processing: false,
    },
    {
        href: "/work?query=toggle",
        img: "/images/Toggle.jpg",
        title: "Toggle",
        medium: "Engineering",
        processing: false,
    },
    {
        href:"/work?query=numina",
        img: "/images/numina.jpeg",
        title: "Numina",
        medium: "Engineering",
        processing: false,
    },
    {
        href: "/work?query=foam",
        img: "/images/FOAM.png",
        title: "FOAM",
        medium: "Product & Engineering",
        processing: false,
    },
    {
        href: "/work?query=urban-systems",
        img: "/images/Urban.png",
        title: "Urban Systems Lab",
        medium: "Strategizing Urban Resiliency",
        processing: false,
    },
    {       
        href: "/work?query=contingent-clock",
        img: "",
        title: "Contingent Clock",
        medium: "chance and code",
        processing: true,
        setup: setupClock,
        draw: drawClock,
        windowResized,
    },
    {
        href: "/work?query=paper-score-three",
        img: "/images/Paper.jpg",
        title: "Paper Score #3",
        medium: "paper, pulp, piezos, & pure data",
        processing: false,
    },
]


const Work = () => (
  <div className="min-w-0 w-6/8 sm:w-7/8 pt-[6px] sm:pt-[8px]">
    <div className="flex flex-wrap min-w-0">
      {data.map(d => (
        <div
          key={d.href}
          className="min-w-0 w-full sm:w-1/2 md:w-1/3 p-2 pl-4 pt-4 sm:p-4 sm:pl-8 sm:pt-8"
        >
          <WorkItem
            href={d.href}
            img={d.img}
            title={d.title}
            medium={d.medium}
            processing={d.processing}
            setup={d.setup}
            draw={d.draw}
            windowResized={d.windowResized}
          />
        </div>
        ))}
    </div>
  </div>
);

export default Work;
