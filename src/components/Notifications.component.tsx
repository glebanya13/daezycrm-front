import { Badge, message } from 'antd';
import { BellOutlined, BellTwoTone } from '@ant-design/icons';
import React, { useEffect } from 'react';
import { isMobile } from 'react-device-detect';
import { pluralize } from 'pluralize-ru-ts';
import useAuth from '../hooks/useAuth';
import { useGetUncheckedClientNotificationsQuery } from '../store/apis/client.api';
import { useNavigate } from 'react-router-dom';

const notificationsStr = pluralize('непрочитанное уведомление', 'непрочитанных уведомления', 'непрочитанных уведомлений');
export const notificationsShortStr = pluralize('уведомление', 'уведомления', 'уведомлений');

const Icon = isMobile ? BellTwoTone : BellOutlined;

const Notifications: React.FC = () => {
  const { state } = useAuth();
  const isAuth = state === 'auth';
  const { data: notifications } = useGetUncheckedClientNotificationsQuery(undefined, { skip: !isAuth, pollingInterval: 60000, refetchOnFocus: true });
  const nav = useNavigate();

  useEffect(() => {
    const count = notifications?.count;
    if (!count) return;
    message.info(`У вас ${count} ${notificationsStr(count)}`);
  }, [notifications]);

  return (
    <div className={isMobile ? 'component__mobile_notifications' : 'component__desktop_notifications'}>
      {isAuth && (
        <Badge count={notifications?.count}>
          <Icon twoToneColor="#fe8c00" onClick={() => nav('/c/notifications')} />
        </Badge>
      )}
    </div>
  );
};

export default Notifications;
