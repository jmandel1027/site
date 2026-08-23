import React from 'react';

const Fade = ({ children }: { children: React.ReactNode }) => (
  <div className="inline animate-fade-in">{children}</div>
);

export default Fade;
