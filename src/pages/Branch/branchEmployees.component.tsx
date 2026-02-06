import { BackButton, EmployeeCard, Grid } from '../../components';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ContentWrapper from '../../components/ContentWrapper.component';
import NotFound from '../NotFount.page';
import React from 'react';
import { Typography } from 'antd';
import { getServiceArray } from '../../utils';
import { useGetEmployeesQuery } from '../../store/apis/employee.api';

const { Text } = Typography;

const BranchEmployees: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { branchId } = useParams();
  if (!branchId) return <NotFound />;
  const service_id = searchParams.get('service_id') ?? undefined;
  const { data, isLoading } = useGetEmployeesQuery({ branchId, service_id });
  const nav = useNavigate();
  return (
    <ContentWrapper title="Выберите специалиста" loading={isLoading}>
      {!data?.length && <Text>Не нашлось специалистов</Text>}
      <Grid cols={2} gap={[30, 30]}>
        {data?.map((item, i) => {
          const services = getServiceArray(item.services);
          return (
            <EmployeeCard
              key={i}
              employee={item}
              hoverable
              onClick={() => nav(item.id + (service_id ? `?service_id=${service_id}` : ''))}
              isDisabled={!services.length}
              wrapperStyle={{ margin: 0 }}
            />
          );
        })}
      </Grid>
      <BackButton />
    </ContentWrapper>
  );
};

export default BranchEmployees;
