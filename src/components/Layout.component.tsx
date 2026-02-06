import React, { useEffect } from 'react';
import { LoadingOutlined } from '@ant-design/icons';
import Menu from './Menu.component';
import Notifications from './Notifications.component';
import { Outlet } from 'react-router-dom';
import cn from 'classnames';
import { isMobile } from 'react-device-detect';
import { useAppSelector } from '../hooks/useAppSelector';
import useAuth from '../hooks/useAuth';

const Layout: React.FC = () => {
  const { tryAuth, state } = useAuth();
  const { role } = useAppSelector((store) => store.client);

  useEffect(() => {
    tryAuth();
  }, []);

  return (
    <div className={cn('component__layout', { layout__mobile: isMobile })}>
      {state === 'wait' ? (
        <LoadingOutlined />
      ) : (
        <>
          <Menu />
          {role === 'company' && <Notifications />}
          <Outlet />
        </>
      )}
    </div>
  );
};

export default Layout;
