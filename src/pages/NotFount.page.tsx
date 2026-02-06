import { Result, Row } from 'antd';
import { Button } from '../components';
import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound: React.FC = () => {
  const nav = useNavigate();

  return (
    <Row justify="center" align="middle" style={{ height: '-webkit-fill-available' }}>
      <Result
        status="404"
        title="К сожалению, эта страница недоступна."
        subTitle="Возможно, вы воспользовались недействительной ссылкой или страница была удалена"
        extra={
          <Row justify="center">
            <Button onClick={() => nav('/')}>Главная</Button>
          </Row>
        }
      />
    </Row>
  );
};

export default NotFound;
