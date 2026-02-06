import React from 'react';
import { isMobile } from 'react-device-detect';

interface IGridProps extends React.PropsWithChildren {
  cols: number;
  gap?: [number, number];
  style?: React.CSSProperties;
}

const Grid: React.FC<IGridProps> = ({ cols, gap, children, style }) => {
  const count = React.Children.count(children);
  return (
    <div
      className="component__grid"
      style={{ gridTemplateColumns: isMobile ? '1fr' : `repeat(${Math.min(cols, count)}, 1fr)`, gridGap: `${gap?.[0]}px ${gap?.[1]}px`, ...style }}
    >
      {children}
    </div>
  );
};

export default Grid;
