import ClientForm from './ClientForm.component';
import CompanyForm from './CompanyForm.component';
import ContentWrapper from '../../../components/ContentWrapper.component';
import React from 'react';
import { useAppSelector } from '../../../hooks/useAppSelector';
import { useGetCompanyQuery } from '../../../store/apis/company.api';

const ProfileEdit: React.FC = () => {
  const { info, role } = useAppSelector((store) => store.client);
  const { data: company, isFetching } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });

  const getTitle = () => {
    if (role === 'company' && !company) return 'Создание профиля';
    return 'Редактирование профиля';
  };

  return (
    <ContentWrapper title={getTitle()} loading={isFetching}>
      {role === 'company' && <CompanyForm company={company} />}
      {role === 'client' && info && <ClientForm {...info} />}
    </ContentWrapper>
  );
};

export default ProfileEdit;
