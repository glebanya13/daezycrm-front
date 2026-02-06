import { Navigate, useNavigate, useSearchParams } from 'react-router-dom';
import { Row, Typography } from 'antd';
import { Button } from '../../components';
import CompanyForm from './companyForm.component';
import ContentWrapper from '../../components/ContentWrapper.component';
import React from 'react';
import { useAppSelector } from '../../hooks/useAppSelector';

const { Text } = Typography;

const Login: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { token } = useAppSelector((state) => state.client);
  const nav = useNavigate();

  if (token) return <Navigate replace to={searchParams.get('redirect_url') || '..'} />;

  return (
    <ContentWrapper title="Войдите в систему">
      <CompanyForm />
      <Row justify="center" style={{ marginBottom: '24px' }}>
        <Text>Или</Text>
      </Row>
      <Button onClick={() => nav('/sign-up')}>Зарегистрироваться</Button>
    </ContentWrapper>
  );
};

export default Login;
