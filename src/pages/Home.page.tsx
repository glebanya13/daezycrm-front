import { Button, CompanyCard, ContentWrapper, Grid } from '../components';
import { useGetAllCompaniesQuery, useGetCompanyQuery } from '../store/apis/company.api';
import React from 'react';
import { useAppSelector } from '../hooks/useAppSelector';
import { useNavigate } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle';

const btns = [
  {
    title: 'Филиалы',
    path: '/c/branches',
  },
  {
    title: 'Сотрудники',
    path: '/c/employees',
  },
  {
    title: 'Записи',
    path: '/c/appointments',
  },
  {
    title: 'База клиентов',
    path: '/c/base',
  },
  {
    title: 'Индивидуальный дизайн',
    path: 'c/design',
  },
];

const Companies: React.FC = () => {
  usePageTitle('Главная');
  const { role, info } = useAppSelector((state) => state.client);
  const isClient = !role || role === 'client';
  const { data, isLoading } = useGetAllCompaniesQuery(undefined, { skip: !isClient });
  const { data: company, isFetching } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const nav = useNavigate();

  return (
    <ContentWrapper
      title={
        isClient ? (
          <>
            <span className="title__custom_text">D</span>
            <span className="title__text">aezy</span>
            <span className="title__custom_text">CRM</span>
          </>
        ) : (
          company?.title
        )
      }
      subTitle={!isClient && `${info?.name} ${info?.surname}`}
      loading={isLoading || isFetching}
      image={!isClient ? company?.logo : undefined}
    >
      {isClient && (
        <Grid cols={2} gap={[30, 60]}>
          {data?.map((item, i) => (
            <CompanyCard key={i} {...item} />
          ))}
        </Grid>
      )}
      {role === 'company' &&
        btns.map(({ path, title }, i) => (
          <Button size="large" key={i} className="link" m_b onClick={() => nav(path)}>
            {title}
          </Button>
        ))}
    </ContentWrapper>
  );
};

export default Companies;
