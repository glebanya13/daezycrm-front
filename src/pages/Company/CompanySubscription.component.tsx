import { Button } from '../../components';
import ContentWrapper from '../../components/ContentWrapper.component';
import React from 'react';
import { Typography } from 'antd';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useGetCompanyQuery } from '../../store/apis/company.api';
import { useNavigate } from 'react-router-dom';

const { Paragraph, Text } = Typography;

const CompanySubscription: React.FC = () => {
  const { info } = useAppSelector((state) => state.client);
  const { data } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const nav = useNavigate();

  return (
    <ContentWrapper title="Подписка" image={data?.logo}>
      <Paragraph style={{ fontSize: '1rem' }}>Ваша подписка действительна до:</Paragraph>
      <Text strong style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>
        14.02.2020
      </Text>
      <Button onClick={() => nav('/c/design')}>Индивидуальный дизайн</Button>
    </ContentWrapper>
  );
};

export default CompanySubscription;
