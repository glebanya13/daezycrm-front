import { BackButton } from '../../components';
import ContentWrapper from '../../components/ContentWrapper.component';
import NotFound from '../NotFount.page';
import { ProfileLinkButton } from '../Profile/profile.component';
import React from 'react';
import { useGetCompanyBySlugQuery } from '../../store/apis/company.api';
import { useParams } from 'react-router-dom';

const CompanyContacts: React.FC = () => {
  const { slug } = useParams();
  if (!slug) return <NotFound />;
  const { data, isLoading } = useGetCompanyBySlugQuery({ slug });

  return (
    <ContentWrapper title="Контакты" loading={isLoading}>
      {data?.links.map((item) => (
        <ProfileLinkButton key={item.id} {...item} companyId={NaN} />
      ))}
      <BackButton />
    </ContentWrapper>
  );
};

export default CompanyContacts;
