import { ContentWrapper } from '../components';
import React from 'react';
import { Typography } from 'antd';
import usePageTitle from '../hooks/usePageTitle';

const { Paragraph } = Typography;

const About: React.FC = () => {
  usePageTitle('О нас');

  return (
    <ContentWrapper title="Daezy Agency" image=" ">
      <Paragraph style={{ textAlign: 'center' }}>
        Мы Daezy Agency Наша задача сделать ваш бизнес удобным, прибыльным и простым. Наша онлайн запись создана для тех, кто не хочет оставаться на
        одном месте. Для тех, кто хочет расти и развиваться вместе со своим бизнесом.
      </Paragraph>
      <Paragraph style={{ textAlign: 'center' }}>
        Мы-сплочённая команда, которая делает мир лучше. Общение и работа доставляет для нас и наших клиентов-исключительно удовольствием.
      </Paragraph>
      <Paragraph style={{ textAlign: 'center' }}>Мы-качество, мы-Daezy</Paragraph>
    </ContentWrapper>
  );
};

export default About;
