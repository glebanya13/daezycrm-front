import { Button, ContentWrapper } from '../components';
import React from 'react';
import { Typography } from 'antd';
import usePageTitle from '../hooks/usePageTitle';

const { Paragraph } = Typography;

const data = [
  {
    title: 'Instagram',
    path: 'https://vk.com',
  },
  {
    title: 'WhatsApp',
    path: 'https://vk.com',
  },
  {
    title: 'Telegram',
    path: 'https://vk.com',
  },
  {
    title: 'Вконтакте',
    path: 'https://vk.com',
  },
  {
    title: 'Сайт',
    path: 'https://vk.com',
  },
];
const Contacts: React.FC = () => {
  usePageTitle('Контакты');

  return (
    <ContentWrapper title="Связаться с нами">
      <Paragraph style={{ width: '40vw', alignSelf: 'center', fontSize: '1.2rem', textAlign: 'center' }}>
        Если остались вопросы Вы можете написать нам в любой социальной сети
      </Paragraph>
      {data.map(({ path, title }, i) => (
        <Button key={i} className="link" size="large" target="_blank" href={path} style={{ marginBottom: '1.5rem' }}>
          {title}
        </Button>
      ))}
    </ContentWrapper>
  );
};

export default Contacts;
