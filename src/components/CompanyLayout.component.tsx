import { Navigate, Outlet } from 'react-router-dom';
import React from 'react';
import { message } from 'antd';
import { useAppSelector } from '../hooks/useAppSelector';

const CompanyLayout: React.FC = () => {
  const { role, info } = useAppSelector((store) => store.client);
  if (role !== 'company') return <Navigate replace to=".." />;
  if (!info?.company_id) {
    message.info('Сначала заполните данные о компании');
    return <Navigate replace to="/i/profile/edit" />;
  }
  return <Outlet />;
};

export default CompanyLayout;
