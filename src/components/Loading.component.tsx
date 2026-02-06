import { LoadingOutlined } from '@ant-design/icons';
import React from 'react';

interface ILoadingProps {
  height?: string | number;
}

const Loading: React.FC<ILoadingProps> = ({ height }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', width: '100%', height: height ?? '100%' }}>
      <LoadingOutlined />
    </div>
  );
};

export default Loading;
