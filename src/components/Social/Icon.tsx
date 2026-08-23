import React from 'react';

type IconProps = {
    width: number,
    height: number,
    url: string,
    image: string
}

const Icon = ({
  width,
  height,
  url,
  image,
}: IconProps) => (
  <div className="min-w-0 pr-4 pt-1 pb-1" style={{ width, height }}>
    <a href={url}>
      {/* eslint-disable-next-line @next/next/no-img-element -- remote icons; plain <img> keeps the original inline layout */}
      <img src={image} alt={url} className="min-w-0 max-w-full h-auto" />
    </a>
  </div>
);

export default Icon;
