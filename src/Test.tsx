/** @jsxImportSource @saunos/restyle-components */

import { FC } from 'react';

const Test: FC<{ className?: string }> = ({ className }) => {
  return (
    <div className={className} css={{ backgroundColor: 'red' }}>
      Test
    </div>
  );
};

export default () => {
  return <Test css={{ backgroundColor: 'red' }} />;
};
