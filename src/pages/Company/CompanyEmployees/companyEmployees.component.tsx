import { BackButton, Button, EmployeeCard, Grid, SelectBranch } from '../../../components';
import { Modal, message } from 'antd';
import React, { useState } from 'react';
import { useDeleteEmployeeMutation, useGetEmployeesQuery } from '../../../store/apis/employee.api';
import { useNavigate, useSearchParams } from 'react-router-dom';
import ContentWrapper from '../../../components/ContentWrapper.component';
import { useAppSelector } from '../../../hooks/useAppSelector';
import { useGetCompanyQuery } from '../../../store/apis/company.api';
import usePageTitle from '../../../hooks/usePageTitle';

const CompanyEmployees: React.FC = () => {
  usePageTitle('Сотрудники');
  const [searchParams, setSearchParams] = useSearchParams();
  const { info } = useAppSelector((state) => state.client);
  const { data, isFetching } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const [branchId, setBranchId] = useState<string>(searchParams.get('branchId') ?? '');
  const { data: employees } = useGetEmployeesQuery({ branchId }, { skip: !branchId });
  const [deleteEmployee] = useDeleteEmployeeMutation();
  const nav = useNavigate();

  const onDelete = (id: number) => {
    Modal.confirm({
      title: 'Подтвердите действие',
      content: 'Вы действительно хотите удалить сотрудника?',
      okText: 'Да, удалить',
      cancelText: 'Нет, оставить',
      onOk: () =>
        deleteEmployee({ branchId: Number(branchId), employeeId: id })
          .unwrap()
          .then(() => message.success('Сотрудник удален'))
          .catch(() => message.error('Ошибка при удалении сотрудника')),
    });
  };

  const onSwitchBranch = (id: string) => {
    setSearchParams({ branchId: id });
    setBranchId(id);
  };

  return (
    <ContentWrapper title="Сотрудники организации" image={data?.logo} loading={isFetching}>
      {!!info?.company_id && <SelectBranch companyId={String(info.company_id)} value={branchId} onChange={onSwitchBranch} />}
      {!!employees?.length && (
        <Grid cols={2} gap={[30, 120]} style={{ marginBottom: '2rem' }}>
          {employees.map((item) => (
            <EmployeeCard
              key={item.id}
              employee={item}
              hoverable
              onDelete={onDelete}
              onClick={() => nav(`create/${branchId}?employeeId=${item.id}`)}
            />
          ))}
        </Grid>
      )}
      {!!branchId && (
        <>
          <Button m_b onClick={() => nav(`create/${branchId}`)}>
            Добавить сотрудника
          </Button>
          <Button m_b onClick={() => nav(`/c/services?branchId=${branchId}`)}>
            Редактировать услуги
          </Button>
          <Button onClick={() => nav(`/c/schedules?branchId=${branchId}`)}>Редактировать расписания</Button>
        </>
      )}
      <BackButton to="/" />
    </ContentWrapper>
  );
};

export default CompanyEmployees;
