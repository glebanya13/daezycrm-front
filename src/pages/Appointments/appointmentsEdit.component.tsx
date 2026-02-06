import { AppointmentCard, BackButton, Button } from '../../components';
import { Modal, Row, message } from 'antd';
import { useDeleteUserAppointmentMutation, useGetUserAppointmentQuery } from '../../store/apis/appointment.api';
import { useNavigate, useParams } from 'react-router-dom';
import ContentWrapper from '../../components/ContentWrapper.component';
import React from 'react';
import dayjs from 'dayjs';
import { useAppActions } from '../../hooks/useAppActions';
import { useGetCompanyQuery } from '../../store/apis/company.api';

const AppointmentsEdit: React.FC = () => {
  const { appointmentId } = useParams();
  const { setAppointment } = useAppActions();
  const { data, isFetching } = useGetUserAppointmentQuery({ appointmentId: Number(appointmentId) }, { skip: !appointmentId });
  const { data: company } = useGetCompanyQuery({ companyId: String(data?.company_id) }, { skip: !data?.company_id });
  const [deleteAppointment] = useDeleteUserAppointmentMutation();
  const nav = useNavigate();

  const handleDelete = () => {
    if (!appointmentId) return;
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `Отменить запись?`,
      okText: 'Да,отменить',
      cancelText: 'Нет, оставить',
      onOk: async () =>
        await deleteAppointment({ appointmentId: Number(appointmentId) })
          .then(() => {
            message.success('Запись отменена');
            nav('..');
          })
          .catch(() => message.error('Ошибка при отмене записи')),
    });
  };

  const handleEdit = async (step: AppointmentStep) => {
    if (!data || !company) return;
    const { employee, date, service, time, id } = data;
    const url = `/company/${company.slug}/branches/${employee.branch_id}/employees/${employee.id}?step=${step}`;
    await setAppointment({ date: dayjs(date), service, time, id });
    nav(url);
  };

  return (
    <ContentWrapper title="Редактирование записи" loading={isFetching}>
      {data && <AppointmentCard appointment={data} />}
      {/* <Row style={{ marginTop: '1rem' }} justify="center">
        <Button m_b>Изменить специалиста</Button>
      </Row> */}
      <Row style={{ marginTop: '1rem' }} justify="center">
        <Button m_b onClick={() => handleEdit('service')}>
          Изменить услугу
        </Button>
      </Row>
      <Row justify="center">
        <Button m_b onClick={() => handleEdit('date')}>
          Изменить дату и время
        </Button>
      </Row>
      <Row justify="center">
        <Button m_b onClick={handleDelete}>
          Отменить запись
        </Button>
      </Row>
      <Row>
        <BackButton />
      </Row>
    </ContentWrapper>
  );
};

export default AppointmentsEdit;
