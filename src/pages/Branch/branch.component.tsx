import { BackButton, BranchCard, Grid } from '../../components';
import { Row, Typography } from 'antd';
import { useParams, useSearchParams } from 'react-router-dom';
import ContentWrapper from '../../components/ContentWrapper.component';
import { NotFound } from '..';
import React from 'react';
import { useGetCompanyBySlugQuery } from '../../store/apis/company.api';

const { Text } = Typography;

const Branch: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { slug } = useParams();
  if (!slug) return <NotFound />;
  const { data, isLoading } = useGetCompanyBySlugQuery({ slug });
  const serviceFirst = Boolean(searchParams.get('service_first'));

  return (
    <ContentWrapper title="Выберите филиал" loading={isLoading}>
      <Text style={{ marginBottom: '2rem', fontSize: '1.25rem' }}>{data?.title}</Text>
      <Grid cols={2} gap={[30, 30]}>
        {data?.branches.map((item, i) => (
          <Row key={i} justify="center" align="middle">
            <BranchCard {...item} serviceFirst={serviceFirst} />
          </Row>
        ))}
      </Grid>
      <Row gutter={[24, 24]} style={{ marginBottom: '1rem' }}></Row>
      <BackButton />
    </ContentWrapper>
  );
};

export default Branch;
