import { BackButton, Button, Gallery } from '../../components';
import React, { useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import ContentWrapper from '../../components/ContentWrapper.component';
import { NotFound } from '..';
import { Typography } from 'antd';
import { useGetCompanyBySlugQuery } from '../../store/apis/company.api';
import usePageTitle from '../../hooks/usePageTitle';

const { Text, Paragraph } = Typography;

const buttons = [
  {
    title: 'Записаться',
    path: 'branches?service_first=true',
  },
  {
    title: 'Записаться к специалисту',
    path: 'branches',
  },
];

const Company: React.FC = () => {
  const { slug } = useParams();
  if (!slug) return <NotFound />;
  const { data, isLoading } = useGetCompanyBySlugQuery({ slug });
  const { changeTitle } = usePageTitle();
  const nav = useNavigate();

  useEffect(() => changeTitle(data?.title), [data]);

  return (
    <ContentWrapper image={data?.logo} title={data?.title ?? ''} loading={isLoading}>
      <Paragraph className="company__description">{data?.description}</Paragraph>
      {!!data?.gallery_photos.length && (
        <>
          <Text style={{ marginBottom: '0.5rem', fontWeight: 400 }}>Наши работы</Text>
          <Gallery data={data.gallery_photos} />
        </>
      )}
      {buttons.map(({ path, title }, i) => (
        <Button m_b key={i} onClick={() => nav(path)}>
          {title}
        </Button>
      ))}
      {!!data?.links.length && (
        <Button m_b onClick={() => nav('contacts')}>
          Связаться с нами
        </Button>
      )}
      <BackButton />
    </ContentWrapper>
  );
};

export default Company;
