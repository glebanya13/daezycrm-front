import { To, useNavigate } from 'react-router';
import { ArrowLeftOutlined } from '@ant-design/icons';
import { Button } from '.';
import React from 'react';

interface IBackButtonProps {
  to?: To;
}

const BackButton: React.FC<IBackButtonProps> = ({ to }) => {
  const nav = useNavigate();
  return (
    <Button
      wrapperStyle={{ marginTop: '2rem' }}
      className="component__md_button"
      onClick={() => (to ? nav(to) : nav(-1))}
      icon={<ArrowLeftOutlined style={{ marginLeft: '-8px' }} />}
    >
      Назад
    </Button>
  );
};

export default BackButton;
