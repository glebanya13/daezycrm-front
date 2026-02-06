import { BackButton, Button, ContentWrapper, Grid, ScheduleCard, SelectBranch } from '../../components';
import { Col, Modal, Row, message } from 'antd';
import React, { useCallback, useState } from 'react';
import { useDeleteAppointmentScheduleMutation, useGetBrunchSchedulesQuery, useLazyGetBrunchScheduleQuery } from '../../store/apis/schedule.api';
import { CreateScheduleModal } from '../../components/Modals';
import { useAppSelector } from '../../hooks/useAppSelector';
import { useGetCompanyQuery } from '../../store/apis/company.api';
import useModal from '../../hooks/useModal';
import usePageTitle from '../../hooks/usePageTitle';
import { useSearchParams } from 'react-router-dom';

const CompanySchedules: React.FC = () => {
  usePageTitle('Расписания');
  const [searchParams, setSearchParams] = useSearchParams();
  const { info } = useAppSelector((state) => state.client);
  const { data, isFetching } = useGetCompanyQuery({ companyId: String(info?.company_id) }, { skip: !info?.company_id });
  const [branchId, setBranchId] = useState<string>(searchParams.get('branchId') ?? '');
  const { data: schedules } = useGetBrunchSchedulesQuery({ branchId: Number(branchId) }, { skip: !branchId });
  const [deleteSchedule] = useDeleteAppointmentScheduleMutation();
  const [getSchedule] = useLazyGetBrunchScheduleQuery();

  const [openScheduleModal, createScheduleModal] = useModal(CreateScheduleModal, { key: 'scheduleModal', branchId: Number(branchId) });

  const onSwitchBranch = (id: string) => {
    setSearchParams({ branchId: id });
    setBranchId(id);
  };

  const onRemove = useCallback(
    (scheduleId: string) =>
      Modal.confirm({
        title: 'Подтвердите действие',
        content: 'Вы действительно хотите удалить расписание?',
        okText: 'Да, удалить',
        cancelText: 'Нет, оставить',
        onOk: () =>
          deleteSchedule({ branchId, scheduleId })
            .unwrap()
            .then(() => message.success('Расписание удалено'))
            .catch(() => message.error('Ошибка при удалении расписания')),
      }),
    []
  );

  const onChange = useCallback(async (scheduleId: string) => {
    const schedule = await getSchedule({ branchId: Number(branchId), scheduleId })
      .unwrap()
      .catch(console.log);
    openScheduleModal({ branchId: Number(branchId), schedule: schedule ?? undefined, key: 'scheduleModal' });
  }, []);

  return (
    <ContentWrapper title="Расписания организации" image={data?.logo} loading={isFetching}>
      {!!info?.company_id && <SelectBranch companyId={String(info.company_id)} value={branchId} onChange={onSwitchBranch} />}
      {!!schedules && (
        <>
          <Grid cols={2} gap={[30, 120]} style={{ marginBottom: '2rem' }}>
            {schedules.map((item, i) => (
              <Col key={item.id}>
                <Row justify="center">
                  <ScheduleCard item={item} onDelete={onRemove} onChange={onChange} isSelected={false} isEdit />
                </Row>
              </Col>
            ))}
          </Grid>
          <Button onClick={() => openScheduleModal()}>Создать расписание</Button>
          <BackButton />
        </>
      )}
      {createScheduleModal}
    </ContentWrapper>
  );
};

export default CompanySchedules;
