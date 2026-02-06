import { Button, ContentWrapper, Grid } from '../components';
import { Collapse, Divider, Pagination, Radio, Row, Typography, message } from 'antd';
import { DownOutlined, UpOutlined } from '@ant-design/icons';
import React, { useState } from 'react';
import {
  useCheckClientNotificationMutation,
  useGetCheckedClientNotificationsQuery,
  useGetUncheckedClientNotificationsQuery,
} from '../store/apis/client.api';
import { CheckboxOptionType } from 'antd/es/checkbox';
import cn from 'classnames';
import dayjs from 'dayjs';
import { notificationsShortStr } from '../components/Notifications.component';
import usePageTitle from '../hooks/usePageTitle';

const { Text, Paragraph } = Typography;

interface INotificationCardProps {
  canRead?: boolean;
}

const NotificationCard: React.FC<INotification & INotificationCardProps> = ({ canRead, ...item }) => {
  const [checkClientNotification] = useCheckClientNotificationMutation();

  const header = (
    <div style={{ maxWidth: '100%' }}>
      <div style={{ fontWeight: 400, fontSize: '0.85rem' }}>{dayjs(item.date).format('DD.MM.YYYY')}</div>
      <div style={{ fontWeight: 500, wordWrap: 'break-word' }}>{item.title}</div>
    </div>
  );

  const onClick = async () => {
    const { id } = item;
    const body = new FormData();
    body.append('id', String(id));
    checkClientNotification({ body }).unwrap();
  };

  return (
    <div className={cn('effect__border rounded', 'shadow', { disabled: !canRead })}>
      <Collapse
        className={cn('component__notification_card', 'rounded', { disabled: !canRead })}
        collapsible="header"
        // ghost
        expandIconPosition="end"
        expandIcon={({ isActive, className }) => {
          return isActive ? (
            <UpOutlined className={className + ' component__more_button'} />
          ) : (
            <DownOutlined className={className + ' component__more_button'} />
          );
        }}
      >
        <Collapse.Panel header={header} key="1">
          <Paragraph style={{ whiteSpace: 'pre-line' }}>{item.text}</Paragraph>
          {canRead && (
            <Row justify="end">
              <Button onClick={onClick} style={{ minWidth: '100%', width: '100%', fontSize: '1rem', padding: '0.5rem 1.25rem' }}>
                Прочитать
              </Button>
            </Row>
          )}
        </Collapse.Panel>
      </Collapse>
    </div>
  );
};

type NotificationsMode = 'unchecked' | 'checked';

const options: CheckboxOptionType[] = [
  {
    label: 'Непрочитанные',
    value: 'unchecked',
  },
  {
    label: 'Прочитанные',
    value: 'checked',
  },
];

const Notifications: React.FC = () => {
  usePageTitle('Уведомления');
  const [mode, setMode] = useState<NotificationsMode>('unchecked');
  const [paginationPage, setPaginationPage] = useState(1);
  const { data: unchecked } = useGetUncheckedClientNotificationsQuery(paginationPage, { skip: mode != 'unchecked' });
  const { data: checked } = useGetCheckedClientNotificationsQuery(paginationPage, { skip: mode !== 'checked' });
  const current = mode === 'checked' ? checked : unchecked;
  const [checkClientNotification, { isLoading: isChecking }] = useCheckClientNotificationMutation();

  const handleChangeMode = (mode: NotificationsMode) => {
    setMode(mode);
    setPaginationPage(1);
  };

  const checkAll = () => {
    const body = new FormData();
    if (!unchecked?.count) return;
    unchecked.results.forEach(({ id }) => body.append('id', String(id)));
    checkClientNotification({ body })
      .unwrap()
      .then(() => message.success(`Вы прочитали ${unchecked.count} ${notificationsShortStr(unchecked.count)}`))
      .catch(() => message.error('Ошибка при чтении уведомлений'));
  };

  return (
    <ContentWrapper title="Уведомления">
      <div className="effect__border rounded shadow" style={{ marginBottom: '0.5rem' }}>
        <Radio.Group
          value={mode}
          onChange={(e) => handleChangeMode(e.target.value)}
          options={options}
          optionType="button"
          className="component__login_switch rounded"
          buttonStyle="solid"
        />
      </div>
      {!!current?.results?.length ? (
        <>
          <Divider className="component__divider" style={{ marginTop: '5px' }} />
          <Grid cols={1} gap={[12, 0]}>
            {current.results.map((item) => (
              <NotificationCard key={item.id} {...item} canRead={mode === 'unchecked'} />
            ))}
          </Grid>
          {mode === 'unchecked' && (
            <Button
              loading={isChecking}
              disabled={isChecking}
              onClick={checkAll}
              wrapperStyle={{ marginTop: '2rem' }}
              className="component__md_button"
            >
              Прочитать все
            </Button>
          )}
          {current.count > 10 && (
            <Pagination style={{ marginTop: '1rem' }} current={paginationPage} total={current.count} onChange={setPaginationPage} />
          )}
        </>
      ) : (
        <Text>Уведомлений нет</Text>
      )}
    </ContentWrapper>
  );
};

export default Notifications;
