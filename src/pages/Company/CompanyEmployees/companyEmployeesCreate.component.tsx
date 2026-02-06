import { Avatar, Badge, Form, Row, message } from 'antd';
import { BackButton, Button, Grid, Input, ScheduleCard, SelectService, ServiceCard } from '../../../components';
import { CreateScheduleModal, CreateServiceModal, UploadPhotoModal } from '../../../components/Modals';
import React, { useCallback, useEffect, useState } from 'react';
import { emailRule, phoneRule, requiredRule, textRule } from '../../../hooks/useRules';
import { flattenDeep, values } from 'lodash';
import { useCreateEmployeeMutation, useGetEmployeeQuery, useUpdateEmployeeMutation } from '../../../store/apis/employee.api';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import ContentWrapper from '../../../components/ContentWrapper.component';
import { PlusOutlined } from '@ant-design/icons';
import { getServiceArray } from '../../../utils';
import { useGetBrunchSchedulesQuery } from '../../../store/apis/schedule.api';
import { useGetServicesQuery } from '../../../store/apis/service.api';
import useModal from '../../../hooks/useModal';
import usePhoneNumber from '../../../hooks/usePhoneNumber';
import useSteps from '../../../hooks/useSteps';
import { v4 } from 'uuid';

interface IFormData {
  name: string;
  discharge: string;
  phone_number: string;
  email: string;
}

const checkFormData = (data: any): data is IFormData => 'name' in data && 'discharge' in data && 'phone_number' in data && 'email' in data;

const steps = ['info', 'schedule', 'services'] as const;
type Step = typeof steps[number];

const CompanyEmployeesCreate: React.FC = () => {
  const { branchId } = useParams();
  const [searchParams] = useSearchParams();
  const [createEmploy] = useCreateEmployeeMutation();
  const [updateEmploy] = useUpdateEmployeeMutation();
  const { data: services } = useGetServicesQuery({ branchId: Number(branchId) }, { skip: !branchId });
  const { data: schedules } = useGetBrunchSchedulesQuery({ branchId: Number(branchId) }, { skip: !branchId });
  const nav = useNavigate();
  const [employeeForm] = Form.useForm();
  const employeeId = searchParams.get('employeeId');
  const { data: employee, isFetching: isEmployeeFetching } = useGetEmployeeQuery(
    { branchId: String(branchId), employeeId: String(employeeId) },
    { skip: !employeeId || !branchId }
  );
  const [formData, setFormData] = useState<Partial<IFormData>>({});
  const [addedServices, setAddedServices] = useState<number[]>([]);
  const [selectedScheduleId, setSelectedScheduleId] = useState<number | undefined>(employee?.schedule_id);
  const { currentStep, nextStep, prevStep } = useSteps<Step>({ steps: [...steps] });

  const [openScheduleModal, createScheduleModal] = useModal(CreateScheduleModal, { key: 'scheduleModal', branchId: Number(branchId) });
  const [openServiceModal, createServiceModal] = useModal(CreateServiceModal, { key: 'serviceModal', branchId: Number(branchId) });
  const [openPhotoModal, uploadPhotoModal, photo] = useModal(UploadPhotoModal, { key: 'photoModal', title: 'Загрузите фото сотрудника' });
  const { validate } = usePhoneNumber();

  const handleCreateEmployee = async () => {
    if (!checkFormData(formData) || !addedServices.length || !selectedScheduleId) return;
    const body = new FormData();
    body.append('name', formData.name);
    body.append('discharge', formData.discharge);
    body.append('phone_number', formData.phone_number);
    if (formData.email) body.append('email', formData.email);
    addedServices.forEach((item) => body.append('service_ids', String(item)));
    body.append('schedule_id', String(selectedScheduleId));
    if (photo) body.append('photo', new File([await (await fetch(photo)).blob()], `${v4()}.png`, { type: 'image/png' }));
    createEmploy({ body, branchId: Number(branchId) })
      .unwrap()
      .then(() => {
        message.success('Сотрудник успешно создан');
        nav(`/c/employees?branchId=${branchId}`);
      })
      .catch((error) => {
        const msg = flattenDeep(values<string>(error.data))[0];
        message.error(msg ?? 'Ошибка при создании сотрудника');
      });
  };

  const handleUpdateEmployee = async () => {
    if (!employee) return;
    const body = new FormData();
    if (formData.name) body.append('name', formData.name);
    if (formData.discharge) body.append('discharge', formData.discharge);
    addedServices.forEach((item) => body.append('service_ids', String(item)));
    if (selectedScheduleId) body.append('schedule_id', String(selectedScheduleId));
    if (photo) body.append('photo', new File([await (await fetch(photo)).blob()], `${v4()}.png`, { type: 'image/png' }));
    updateEmploy({ body, branchId: Number(branchId), employeeId: employee.id })
      .unwrap()
      .then(() => {
        message.success('Сотрудник успешно обновлен');
        nav(`/c/employees?branchId=${branchId}`);
      })
      .catch(() => message.error('Ошибка при обновлении сотрудника'));
  };

  useEffect(() => {
    if (!employee) return;
    const { discharge, name, email } = employee;
    employeeForm.setFields([
      { name: 'name', value: name },
      { name: 'discharge', value: discharge },
      { name: 'email', value: email },
    ]);
    const services = getServiceArray(employee.services);
    setAddedServices(services.map((item) => item.id));
    setSelectedScheduleId(employee.schedule_id);
  }, [employee]);

  const getPageTitle = () => {
    return `${employee ? 'Изменение' : 'Добавление'} ${currentStep === 'info' ? 'сотрудника' : currentStep === 'services' ? 'услуг' : 'расписания'}`;
  };

  const getPageSubTitle = () => {
    switch (currentStep) {
      case 'info':
        return 'Заполните основную информацию о сотруднике';
      case 'schedule':
        return 'Выберите существующее расписание или создайте новое';
      case 'services':
        return `Выберите существующие услуги или создайте новые\nУслуг добавлено: ${addedServices.length}`;
    }
  };

  const handleGoNext = (data?: any) => {
    switch (currentStep) {
      case 'info':
        if (!photo && !employee?.photo) return message.info('Загрузите аватар сотрудника');
        setFormData({ ...data, phone_number: validate(data.phone_number ?? '') });
        nextStep();
        return;
      case 'schedule':
        if (!selectedScheduleId) return message.info('Расписание для сотрудника не выбрано');
        nextStep();
        return;
      case 'services':
        if (!addedServices.length) return message.info('Сотруднику не добавлено ни одной услуги');
        employee ? handleUpdateEmployee() : handleCreateEmployee();
        return;
    }
  };

  return (
    <ContentWrapper title={getPageTitle()} loading={isEmployeeFetching} subTitle={getPageSubTitle()}>
      {currentStep === 'info' && (
        <Form form={employeeForm} onFinish={handleGoNext}>
          <Form.Item>
            <Row justify="center">
              <Badge
                count={<PlusOutlined onClick={() => openPhotoModal()} style={{ padding: '5px', backgroundColor: '#ff4d4f', borderRadius: '50%' }} />}
                offset={[-10, 90]}
              >
                <Avatar src={photo ?? employee?.photo} size={100} />
              </Badge>
            </Row>
          </Form.Item>
          <Form.Item name="name" initialValue={formData.name} rules={[requiredRule, textRule]}>
            <Input placeholder="Имя" />
          </Form.Item>
          <Form.Item name="discharge" initialValue={formData.discharge} rules={[requiredRule, textRule]}>
            <Input placeholder="Специальность" />
          </Form.Item>
          <Form.Item
            name="phone_number"
            initialValue={formData.phone_number}
            hidden={!!employee}
            rules={!employee ? [requiredRule, phoneRule] : undefined}
          >
            <Input placeholder="Номер телефона" />
          </Form.Item>
          <Form.Item
            name="email"
            initialValue={formData.email}
            hidden={!!employee}
            rules={!employee ? [{ ...emailRule, warningOnly: true }] : undefined}
          >
            <Input placeholder="Email" type="email" inputMode="email" />
          </Form.Item>
          <Form.Item style={{ marginTop: '3rem' }}>
            <Button htmlType="submit">Далее</Button>
            <Row justify="center">
              <BackButton />
            </Row>
          </Form.Item>
        </Form>
      )}
      {currentStep === 'schedule' && schedules && (
        <>
          <Grid cols={2} gap={[30, 30]} style={{ marginBottom: '2rem' }}>
            {schedules.map((item) => (
              <ScheduleCard
                key={item.id}
                isSelected={selectedScheduleId === item.id}
                item={item}
                onSelect={(id) => setSelectedScheduleId(Number(id))}
              />
            ))}
          </Grid>
          <Button m_b onClick={() => openScheduleModal()}>
            Создать расписание
          </Button>
          <Button m_b onClick={handleGoNext}>
            Далее
          </Button>
          <Button onClick={() => prevStep()}>Назад</Button>
        </>
      )}
      {currentStep === 'services' && services && branchId && (
        <>
          <SelectService selectedServices={addedServices} isMultiple branchId={Number(branchId)} onSelect={setAddedServices} />
          <Button wrapperStyle={{ marginTop: '1rem' }} m_b onClick={() => openServiceModal()}>
            Создать услугу
          </Button>
          <Button m_b onClick={handleGoNext}>
            Сохранить
          </Button>
          <Button onClick={() => prevStep()}>Назад</Button>
        </>
      )}
      {createServiceModal}
      {createScheduleModal}
      {uploadPhotoModal}
    </ContentWrapper>
  );
};

export default CompanyEmployeesCreate;
