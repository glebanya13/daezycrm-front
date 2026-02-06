import { Button, Calendar, ContentWrapper, EmployeeCard, Grid, Input, PhoneInput, SelectService } from '../components';
import { Col, Divider, Form, Row, Timeline, message } from 'antd';
import React, { useEffect } from 'react';
import { phoneRule, requiredRule } from '../hooks/useRules';
import { useCreateAppointmentMutation, useUpdateUserAppointmentMutation } from '../store/apis/appointment.api';
import { useGetAppointmentScheduleQuery, useGetBrunchScheduleQuery, useLazyGetAvailableTimesQuery } from '../store/apis/schedule.api';
import { useGetCompanyBranchQuery, useGetCompanyBySlugQuery } from '../store/apis/company.api';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import NotFound from './NotFount.page';
import dayjs from 'dayjs';
import { getServiceArray } from '../utils';
import { isMobile } from 'react-device-detect';
import { useAppSelector } from '../hooks/useAppSelector';
import useAppointmentController from '../hooks/useAppointmentController';
import { useGetEmployeeQuery } from '../store/apis/employee.api';
import useService from '../hooks/useService';

const m = [3600, 60, 1];

interface IClientFormData {
  name: string;
  phone_number: string;
}

const Employee: React.FC = () => {
  const { slug, employeeId, branchId } = useParams();
  const { info } = useAppSelector((store) => store.client);
  const [searchParams] = useSearchParams();
  const { getServicePrice } = useService();
  if (!slug || !branchId || !employeeId) return <NotFound />;
  const { data: company, isFetching: isCompanyFetching } = useGetCompanyBySlugQuery({ slug });
  const { data: branch, isFetching: isBranchFetching } = useGetCompanyBranchQuery({ companyId: String(company?.id), branchId }, { skip: !company });
  const { data: employee, isSuccess: employeeSuccess, isFetching: isEmployeeFetching } = useGetEmployeeQuery({ branchId, employeeId });
  const { data: schedule } = useGetBrunchScheduleQuery(
    { branchId: Number(branchId), scheduleId: String(employee?.schedule_id) },
    { skip: !employeeSuccess }
  );
  const { data: appointmentSchedule, isFetching: isScheduleFetching } = useGetAppointmentScheduleQuery(
    { branchId, scheduleId: String(employee?.schedule_id) },
    { skip: !employeeSuccess }
  );
  const appointment = useAppointmentController(searchParams.get('step') as AppointmentStep);
  const [createAppointment, { isLoading: isCreatingAppointment }] = useCreateAppointmentMutation();
  const [updateAppointment, { isLoading: isUpdatingAppointment }] = useUpdateUserAppointmentMutation();
  const [getAvailableTimes, { data: availableTimes, isFetching: isTimesFetching }] = useLazyGetAvailableTimesQuery();
  const nav = useNavigate();
  const [form] = Form.useForm();

  const confirm = async () => {
    const url = `/company/${slug}/branches/${branchId}/employees/${employeeId}?step=confirm`;
    if (!appointment.isAuth) return nav(`/login?redirect_url=${url}`);
    const { date, service, time } = appointment.data;
    if (!date || !service || !time || !info) return;
    const name = `${info.name} ${info.surname}`;
    await createAppointment({
      branchId,
      body: {
        date: date.format('MM-DD-YYYY'),
        employee_id: Number(employeeId),
        name,
        phone_number: info.phone_number,
        service_id: service.id,
        time,
      },
    })
      .unwrap()
      .then(() => {
        message.success('Вы успешно записались');
        nav('/i/appointments');
      })
      .catch(() => {
        message.error('Ошибка при записи на услугу');
      });
  };

  const update = async () => {
    const { date, service, time, id } = appointment.data;
    if (!date || !service || !time || !id || !info) return;
    const name = `${info.name} ${info.surname}`;
    await updateAppointment({
      appointmentId: id,
      body: {
        date: date.format('MM-DD-YYYY'),
        service_id: service.id,
        time,
        employee_id: Number(employeeId),
        // name,
        // phone_number: info.phone_number,
      },
    })
      .unwrap()
      .then(() => {
        message.success('Вы успешно обновили запись');
        nav('/i/appointments');
      })
      .catch(() => {
        message.error('Ошибка при обновлении записи');
      });
  };

  const registerClient = async (data: IClientFormData) => {
    const { date, service, time } = appointment.data;
    if (!date || !service || !time || !info) return;
    createAppointment({
      branchId,
      body: {
        ...data,
        date: date.format('MM-DD-YYYY'),
        employee_id: Number(employeeId),
        service_id: service.id,
        time,
      },
    })
      .unwrap()
      .then(() => {
        message.success('Вы успешно записали клиента');
        nav(`/c/appointments?branchId=${branchId}`);
      })
      .catch(() => {
        message.error('Ошибка при записи клиента на услугу');
      });
  };

  const handleEditData = (data: string | dayjs.Dayjs | number) => {
    const { step, saveStepData } = appointment;
    if (step === 'time' && typeof data === 'string') {
      saveStepData(data);
    } else if (step === 'date' && dayjs.isDayjs(data)) {
      getAvailableTimes({ branchId, employeeId, date: data, serviceId: String(appointment.data.service!.id) })
        .unwrap()
        .then((times) => {
          if (!times.length) message.info('Нет свободного времени на эту дату');
          saveStepData(data);
        })
        .catch(() => message.error('Ошибка при загрузке данных'));
    } else if (step === 'service' && ['undefined', 'number'].includes(typeof data) && employee) {
      const services = getServiceArray(employee.services);
      const service = services.find((item) => item.id === data);
      if (!service) return;
      saveStepData(service);
    }
  };

  const getTitle = () => {
    switch (appointment.step) {
      case 'service':
        return 'Выберите услугу';
      case 'date':
        return 'Выберите дату';
      case 'time':
        return 'Выберите время';
      default:
        return '';
    }
  };

  const handleGoNext = () => {
    switch (appointment.step) {
      case 'service':
        if (!appointment.data.service) return message.info('Выберите услугу');
        break;
      case 'date':
        if (!appointment.data.date) return message.info('Выберите дату записи');
        if (!availableTimes?.length) return message.info('Нет свободного времени на эту дату');
        break;
      case 'time':
        if (!appointment.data.time) return message.info('Выберите время записи');
        if (!availableTimes?.includes(appointment.data.time)) return message.info('Выбранное время больше не доступно для записи');
        break;
    }
    appointment.goNext();
  };

  useEffect(() => {
    if (!employee) return;
    const { data, resetAppointment } = appointment;
    if (data.date && data.service) {
      getAvailableTimes({ branchId, employeeId, date: data.date, serviceId: String(data.service.id) });
    }
    const serviceId = Number(searchParams.get('service_id'));
    const services = getServiceArray(employee.services);
    const service = services.find((item) => item.id === serviceId);
    if (appointment.step === 'service' && service) appointment.saveService(service);
    return () => {
      resetAppointment();
    };
  }, [employee]);

  if (appointment.step === 'confirm' && appointment.data.service)
    return (
      <ContentWrapper title={isCreatingAppointment ? 'Создание записи' : 'Подтвердите запись'} loading={isCreatingAppointment}>
        <Row align="middle" style={{ flex: 1 }}>
          <Col>
            <Row justify="center">{employee && <EmployeeCard employee={employee} />}</Row>
            <Divider className="component__divider" />
            <Row justify="start">
              <Timeline
                className="component__confirm_appointment"
                items={[
                  {
                    children: appointment.data.service.title,
                    color: '#f83600',
                  },
                  {
                    children: appointment.data.date?.format('DD.MM.YYYY'),
                    color: '#f83600',
                  },
                  {
                    children: appointment.data.time,
                    color: '#f83600',
                  },
                  {
                    children: `${branch?.city} ${branch?.address}`,
                    color: '#f83600',
                  },
                  {
                    children: getServicePrice(appointment.data.service),
                    color: '#f83600',
                    style: { display: !appointment.data.service?.price_from_field ? 'none' : undefined },
                  },
                ]}
              />
            </Row>
            {appointment.isCompany ? (
              <>
                <Divider className="component__divider" />
                <Form form={form} layout="vertical" onFinish={registerClient}>
                  <Form.Item label="Имя клиента" name="name" rules={[requiredRule]}>
                    <Input placeholder="Олег" />
                  </Form.Item>
                  <Form.Item label="Телефон клиента" name="phone_number" rules={[requiredRule, phoneRule]}>
                    <PhoneInput />
                  </Form.Item>
                  <Form.Item>
                    <Button htmlType="submit">Записать клиента</Button>
                  </Form.Item>
                </Form>
              </>
            ) : (
              <Row justify="center">
                {appointment.data.id ? (
                  <Button m_b onClick={update}>
                    Обновить запись
                  </Button>
                ) : (
                  <Button m_b onClick={confirm}>
                    {appointment.isAuth ? 'Записаться' : 'Войти, чтобы записаться'}
                  </Button>
                )}
              </Row>
            )}

            <Row justify="center">
              <Button onClick={appointment.goPrev}>Назад</Button>
            </Row>
          </Col>
        </Row>
      </ContentWrapper>
    );

  return (
    <ContentWrapper
      title={getTitle()}
      loading={isCompanyFetching || isBranchFetching || isEmployeeFetching || isScheduleFetching || (appointment.step === 'time' && isTimesFetching)}
    >
      <div
        style={{
          height: isMobile ? undefined : '-webkit-fill-available',
          maxWidth: '80%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <Grid cols={2} gap={[30, 120]} style={{ flex: 1 }}>
          <Row align="middle" justify="center" style={{ width: '100%', height: '100%' }}>
            {employee && <EmployeeCard employee={employee} appointment={appointment.data} />}
          </Row>
          <Row align="middle" justify="center" style={{ width: '100%', height: '100%' }}>
            {appointment.step === 'service' && employee && (
              <SelectService
                selectedServices={appointment.data.service ? [appointment.data.service.id] : []}
                employeeId={employee.id}
                branchId={Number(branchId)}
                onSelect={([id]) => handleEditData(id)}
              />
            )}
            {appointment.step === 'date' && (
              <Calendar value={appointment.data.date} availableDates={appointmentSchedule?.days_by_months} onSelect={handleEditData} />
            )}
            {appointment.step === 'time' && (
              <Row justify="center">
                {availableTimes?.map((item, i) => (
                  <Col style={{ margin: '0 0.5rem' }} key={i}>
                    <Button
                      m_b
                      key={i}
                      isActive={appointment.data.time === item}
                      style={{ width: '100%', minWidth: '100%' }}
                      onClick={() => handleEditData(item)}
                    >
                      {item}
                    </Button>
                  </Col>
                ))}
              </Row>
            )}
          </Row>
        </Grid>
        <div style={{ marginTop: '1rem' }}>
          <Button m_b onClick={handleGoNext}>
            Далее
          </Button>
          <Button m_b onClick={appointment.step === 'service' ? () => nav(-1) : appointment.goPrev}>
            Назад
          </Button>
        </div>
      </div>
    </ContentWrapper>
  );
};

export default Employee;
