import { AppointmentCard, Button, Grid } from '../../components';
import { Divider, Row, Typography } from 'antd';
import { Link, useNavigate } from 'react-router-dom';
import { useGetActiveAppointmentsQuery, useGetLastAppointmentsQuery } from '../../store/apis/appointment.api';
import ContentWrapper from '../../components/ContentWrapper.component';
import React from 'react';
import usePageTitle from '../../hooks/usePageTitle';

const { Text } = Typography;

const Appointments: React.FC = () => {
  usePageTitle('Записи');
  const { data: cur, isFetching } = useGetActiveAppointmentsQuery();
  const { data: last, isSuccess, isFetching: isLastFetching } = useGetLastAppointmentsQuery();
  const nav = useNavigate();
  return (
    <ContentWrapper title="Мои записи" loading={isLastFetching || isFetching}>
      <Text>Планируемые записи</Text>
      <Divider className="component__divider" style={{ marginTop: '5px' }} />
      <Grid cols={2} gap={[30, 30]} style={{ marginBottom: '1rem' }}>
        {!cur?.length ? (
          <Row style={{ flexDirection: 'column' }} align="middle">
            <Text style={{ marginBottom: '1rem' }}>Планируемых записей нет</Text>
            <Button onClick={() => nav('/')}>Записаться</Button>
          </Row>
        ) : (
          cur.map((item, i) => <AppointmentCard key={i} appointment={item} onEdit={() => nav(String(item.id))} />)
        )}
      </Grid>
      {isSuccess && (
        <>
          <Text>Прошлые записи</Text>
          <Divider className="component__divider" style={{ marginTop: '5px' }} />
          <Grid cols={2} gap={[30, 30]}>
            {last?.map((item, i) => (
              <AppointmentCard key={i} appointment={item} />
            ))}
          </Grid>
        </>
      )}
    </ContentWrapper>
  );
};

export default Appointments;
