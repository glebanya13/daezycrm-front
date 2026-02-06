import { BackButton, ContentWrapper } from '../../components';
import { Rate, Typography } from 'antd';
import React from 'react';
import { useRetrieveUserQuery } from '../../store/apis/client.api';
import { useSearchParams } from 'react-router-dom';

const { Paragraph } = Typography;

const CompanyClientProfile: React.FC = () => {
  const [searchParams] = useSearchParams();
  const phone = searchParams.get('phone');
  const { data: client, isFetching, isSuccess } = useRetrieveUserQuery(String(phone), { skip: !phone });

  return (
    <ContentWrapper title={isSuccess ? `${client.name} ${client.surname}` : 'Профиль клиента'} image={client?.avatar} loading={isFetching}>
      <Rate value={client?.rating} />
      <Paragraph>{client?.additional_info}</Paragraph>
      <BackButton />
    </ContentWrapper>
  );
};

export default CompanyClientProfile;
