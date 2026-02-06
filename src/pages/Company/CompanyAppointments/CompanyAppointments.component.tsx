import { Button as AntButton, Avatar, Modal, Row, Table, Typography, message } from 'antd';
import { BackButton, Button, DatePicker, Loading, SelectBranch } from '../../../components';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { concat, filter, keys, max, merge, sortBy } from 'lodash';
import { useDeleteAppointmentMutation, useGetBranchAppointmentsQuery, useSetUserUnvisitedMutation } from '../../../store/apis/appointment.api';
import { ChangeFinalPrice } from '../../../components/Modals';
import { CloseOutlined } from '@ant-design/icons';
import { ColumnsType } from 'antd/lib/table';
import CompanyMobileAppointments from './CompanyMobileAppointments.component';
import ContentWrapper from '../../../components/ContentWrapper.component';
import dayjs from 'dayjs';
import duration from 'dayjs/plugin/duration';
import isBetween from 'dayjs/plugin/isBetween';
import { isMobile } from 'react-device-detect';
import { useAppSelector } from '../../../hooks/useAppSelector';
import { useGetCompanyQuery } from '../../../store/apis/company.api';
import { useGetEmployeesQuery } from '../../../store/apis/employee.api';
import useModal from '../../../hooks/useModal';
import usePageTitle from '../../../hooks/usePageTitle';
import usePhoneNumber from '../../../hooks/usePhoneNumber';

const { Text } = Typography;

dayjs.extend(isBetween);
dayjs.extend(duration);

const defColumns: ColumnsType<DataType> = [
  {
    key: 'time',
    dataIndex: 'time',
    render: (_, item) => item.key?.toString().slice(0, 5),
  },
];

const times = [
  '00:00:00',
  '00:15:00',
  '00:30:00',
  '00:45:00',
  '01:00:00',
  '01:15:00',
  '01:30:00',
  '01:45:00',
  '02:00:00',
  '02:15:00',
  '02:30:00',
  '02:45:00',
  '03:00:00',
  '03:15:00',
  '03:30:00',
  '03:45:00',
  '04:00:00',
  '04:15:00',
  '04:30:00',
  '04:45:00',
  '05:00:00',
  '05:15:00',
  '05:30:00',
  '05:45:00',
  '06:00:00',
  '06:15:00',
  '06:30:00',
  '06:45:00',
  '07:00:00',
  '07:15:00',
  '07:30:00',
  '07:45:00',
  '08:00:00',
  '08:15:00',
  '08:30:00',
  '08:45:00',
  '09:00:00',
  '09:15:00',
  '09:30:00',
  '09:45:00',
  '10:00:00',
  '10:15:00',
  '10:30:00',
  '10:45:00',
  '11:00:00',
  '11:15:00',
  '11:30:00',
  '11:45:00',
  '12:00:00',
  '12:15:00',
  '12:30:00',
  '12:45:00',
  '13:00:00',
  '13:15:00',
  '13:30:00',
  '13:45:00',
  '14:00:00',
  '14:15:00',
  '14:30:00',
  '14:45:00',
  '15:00:00',
  '15:15:00',
  '15:30:00',
  '15:45:00',
  '16:00:00',
  '16:15:00',
  '16:30:00',
  '16:45:00',
  '17:00:00',
  '17:15:00',
  '17:30:00',
  '17:45:00',
  '18:00:00',
  '18:15:00',
  '18:30:00',
  '18:45:00',
  '19:00:00',
  '19:15:00',
  '19:30:00',
  '19:45:00',
  '20:00:00',
  '20:15:00',
  '20:30:00',
  '20:45:00',
  '21:00:00',
  '21:15:00',
  '21:30:00',
  '21:45:00',
  '22:00:00',
  '22:15:00',
  '22:30:00',
  '22:45:00',
  '23:00:00',
  '23:15:00',
  '23:30:00',
  '23:45:00',
] as const;

export type Appointments = Record<string, IAppointment[]>;

const defDataSource: DataType[] = times.map((key) => ({ key }));

interface IAppointmentCardProps {
  appointment: IAppointment;
  branchId: number;
}

const AppointmentCard: React.FC<IAppointmentCardProps> = ({ appointment, branchId }) => {
  const { asNationalFormat } = usePhoneNumber();
  const nav = useNavigate();
  const onClick = () => nav(`/c/client?phone=${appointment.phone_number}`);
  const [deleteAppointment] = useDeleteAppointmentMutation();
  const [openChangeFinalPrice, changeFinalPrice] = useModal(ChangeFinalPrice, { key: 'changeFinalPrice', appointmentId: appointment.id, branchId });
  const [setUserUnvisited] = useSetUserUnvisitedMutation();

  const onDelete = () => {
    Modal.confirm({
      title: 'Подтвердите действие',
      content: 'Вы действительно хотите удалить запись?',
      okText: 'Да, удалить',
      cancelText: 'Нет, оставить',
      onOk: async () =>
        deleteAppointment({ appointmentId: appointment.id, branchId })
          .unwrap()
          .then(() => message.success('Запись удалена'))
          .catch(() => message.error('Ошибка при удалении записи')),
    });
  };

  const onEdit = () => openChangeFinalPrice();

  const onUnvisited = () =>
    Modal.confirm({
      title: 'Подтвердите действие',
      content: 'Клиент не пришел на запись?',
      okText: 'Да, не пришел',
      cancelText: 'Нет, пришел',
      onOk: () =>
        setUserUnvisited({ branchId, appointmentId: appointment.id })
          .unwrap()
          .then(() => message.success('Запись обновлена'))
          .catch(() => message.error('Ошибка при обновлении записи')),
    });

  return (
    <div style={{}}>
      <div>{appointment.service.title}</div>
      <div>
        Стоимость:{' '}
        <span className="info" onClick={onEdit}>
          {appointment.final_price ? `${appointment.final_price} P` : 'Указать'}
        </span>
      </div>
      <div className="info" onClick={onClick}>
        <span>{appointment.name}</span>
        <br />
        <span>{asNationalFormat(appointment.phone_number)}</span>
      </div>
      <div className="appointment_controls">
        <CloseOutlined onClick={onDelete} />
      </div>
      {appointment.is_unvisited ? (
        <div className="appointment_button">Клиент не пришел</div>
      ) : (
        <AntButton onClick={onUnvisited} className="appointment_button">
          Клиент не пришел
        </AntButton>
      )}
      {changeFinalPrice}
    </div>
  );
};

const seconds = [3600, 60, 1];

const toSeconds = (time?: string) => {
  const arr = time
    ?.split(':')
    .map((item) => Number(item))
    .filter((item) => !isNaN(item));
  if (arr?.length !== 3) return 0;
  return arr.reduce((acc, item, i) => acc + item * seconds[i], 0);
};

const CompanyAppointments: React.FC = () => {
  usePageTitle('Записи');
  const [searchParams, setSearchParams] = useSearchParams();
  const [date, setDate] = useState(dayjs(searchParams.get('date') ?? undefined));
  const { info } = useAppSelector((state) => state.client);
  const [branchId, setBranchId] = useState<string>(searchParams.get('branchId') ?? '');
  const { data, isFetching } = useGetBranchAppointmentsQuery(
    { branchId: Number(branchId), date },
    { skip: !branchId, pollingInterval: 60000, refetchOnFocus: true }
  );
  const { data: company } = useGetCompanyQuery({ companyId: String(info?.company_id) });
  const { data: employees } = useGetEmployeesQuery({ branchId }, { skip: !branchId });
  const [appointments, setAppointments] = useState<Appointments>();
  const [columns, setColumns] = useState<ColumnsType<DataType>>(defColumns);
  const [dataSource, setDataSource] = useState<DataType[]>(defDataSource);
  const nav = useNavigate();

  useEffect(() => {
    if (!data) return;
    const appointments = data.reduce((acc, item) => merge(acc, { [item.time]: concat(acc[item.time] ?? [], item) }), {} as Appointments);
    setAppointments(appointments);
  }, [data]);

  useEffect(() => {
    if (!appointments || !employees) {
      setColumns(defColumns);
      setDataSource([]);
      return;
    }
    const curDate = date.format('YYYY-MM-DD');

    const t = sortBy(keys(appointments), (item) => dayjs(`${curDate} ${item}`).unix());
    const lastAppointmentDuration = max(appointments[t[t.length - 1]]?.map((item) => item.service.duration));
    const minTime = dayjs(`${curDate} ${t[0]}`);
    const maxTime = dayjs(`${curDate} ${t[t.length - 1]}`).add(toSeconds(lastAppointmentDuration), 's');

    const d = filter(defDataSource, (item) => dayjs(`${curDate} ${item.key}`).isBetween(minTime, maxTime, 'm', '[]')).map((item) => {
      const apps = appointments[String(item.key)];
      return !apps
        ? item
        : apps.reduce((acc, x) => ({ ...acc, [x.employee.id]: <AppointmentCard branchId={Number(branchId)} appointment={x} /> }), item);
    });

    const matrix: number[][] = new Array(d.length).fill(null).map(() => new Array(employees.length).fill(0));
    const tableMatrix = d.reduce((acc, item, y) => {
      const keysArr = keys(item)
        .filter((key) => key !== 'key')
        .map(Number);
      if (keysArr.length === 0) return acc;
      keysArr.forEach((employeeId) => {
        const x = employees?.findIndex((x) => x.id === employeeId);
        const appointment = appointments?.[String(item.key)]?.find((item) => item.employee.id === employeeId);
        if (x === -1 || !appointment) return;
        const startTime = dayjs(`${appointment.date} ${appointment.time}`);
        const endTime = startTime.add(toSeconds(appointment.service.duration), 's');
        const duration = dayjs.duration(endTime.diff(startTime)).asMinutes() / 15;
        const rowSpan = Math.ceil(duration);
        acc[y][x] = rowSpan;
        for (let i = y + 1; i < y + rowSpan; i++) {
          acc[i][x] = -1;
        }
      });
      return acc;
    }, matrix);

    const c = [
      ...defColumns,
      ...employees.map((employee) => ({
        key: employee.id,
        onCell: (_: any, index: any) => onCell(employee.id, Number(index), tableMatrix),
        dataIndex: employee.id,
        title: (
          <Row
            style={{ display: 'flex', flexDirection: 'column', minWidth: '150px', maxWidth: '250px', overflow: 'hidden', userSelect: 'none' }}
            align="middle"
          >
            <Avatar className="appointments_table__employee_avatar" size={64} src={employee.photo} />
            <Text title={employee.name} style={{ maxWidth: 'inherit', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              {employee.name}
            </Text>
            <span title={employee.discharge} style={{ maxWidth: 'inherit', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden' }}>
              {employee.discharge}
            </span>
          </Row>
        ),
      })),
    ];

    setColumns(c);
    setDataSource(d);
  }, [date, appointments]);

  const onCell = (employeeId: number, y: number, tableMatrix: number[][]) => {
    const x = employees?.findIndex((x) => x.id === employeeId) || 0;
    const rowSpan = tableMatrix[y][x];
    if (rowSpan > 0) return { rowSpan, 'data-filled': true };
    if (rowSpan < 0) return { rowSpan: 0 };
    return {};
  };

  const onSwitchBranch = (id: string) => {
    searchParams.set('branchId', id);
    setSearchParams(searchParams);
    setBranchId(id);
  };

  const onChangeDate = (dayjs: dayjs.Dayjs) => {
    searchParams.set('date', dayjs.format('YYYY-MM-DD'));
    setSearchParams(searchParams);
    setDate(dayjs);
  };

  return (
    <ContentWrapper title="Записи">
      {!!info?.company_id && <SelectBranch companyId={String(info.company_id)} value={branchId} onChange={onSwitchBranch} />}
      {employees && (
        <>
          <DatePicker setValue={onChangeDate} value={date} />
          {!!data?.length && !!dataSource.length ? (
            appointments &&
            (isMobile ? (
              <CompanyMobileAppointments employees={employees} appointments={appointments} date={date} columns={columns} dataSource={dataSource} />
            ) : (
              <Table
                rowClassName="appointments_table__row"
                className="component__appointments_table"
                pagination={false}
                columns={columns}
                dataSource={dataSource}
              />
            ))
          ) : isFetching ? (
            <Loading height="auto" />
          ) : (
            <Text style={{ fontWeight: 500 }}>Записей не найдено</Text>
          )}
          <Button wrapperStyle={{ marginTop: '1rem' }} onClick={() => nav(`/company/${company?.slug}/branches/${branchId}/employees`)}>
            Создать запись
          </Button>
        </>
      )}
      <BackButton to="/" />
    </ContentWrapper>
  );
};

export default CompanyAppointments;
