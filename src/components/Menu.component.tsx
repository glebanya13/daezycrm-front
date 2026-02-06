import { HomeOutlined, LogoutOutlined, MenuOutlined, ProfileOutlined, UserOutlined } from '@ant-design/icons';
import React, { useState } from 'react';
import { Modal } from 'antd';
import cn from 'classnames';
import { isMobile } from 'react-device-detect';
import { useAppSelector } from '../hooks/useAppSelector';
import useAuth from '../hooks/useAuth';
import { useNavigate } from 'react-router-dom';

const LOGOUT_ACTION = 'action:logout';

const authMenuItems: MenuItem[] = [
  {
    icon: <HomeOutlined />,
    title: 'Главная',
    path: '/',
    scope: ['client', 'company', 'employee'],
  },
  {
    icon: <ProfileOutlined />,
    title: 'Мои записи',
    path: '/i/appointments',
    scope: ['client'],
  },
  {
    icon: <UserOutlined />,
    title: 'Профиль',
    path: '/i/profile',
    scope: ['client', 'company', 'employee'],
  },
  {
    icon: <LogoutOutlined />,
    title: 'Выйти',
    path: LOGOUT_ACTION,
    scope: ['client', 'company', 'employee'],
  },
];

const unAuthMenuItems: MenuItem[] = [
  {
    icon: <HomeOutlined />,
    title: 'Главная',
    path: '/',
    scope: ['client', 'company', 'employee'],
  },
  {
    icon: <UserOutlined />,
    title: 'Войти',
    path: '/login',
    scope: ['client', 'company', 'employee'],
  },
];

const MenuItem: React.FC<MenuItem> = ({ icon, path, title }) => (
  <li>
    <div className={isMobile ? 'mobile_menu__item' : 'desktop_menu__item'}>
      <span className={isMobile ? 'mobile_menu__item_icon' : 'desktop_menu__item_icon'}>{icon}</span>
      {!isMobile && <span>{title}</span>}
      <div data-path={path} className="menu_item__wrapper" />
    </div>
  </li>
);

const Menu: React.FC = () => {
  const [opened, setOpened] = useState(false);
  const nav = useNavigate();
  const { state, logOut } = useAuth();
  const { role } = useAppSelector((store) => store.client);

  const handleLogout = () => {
    Modal.confirm({
      title: 'Подтвердите действие',
      content: `Вы действительно хотите выйти?`,
      okText: 'Да, выйти',
      cancelText: 'Нет, остаться',
      onOk: async () => await logOut().then(() => nav(0)),
    });
  };

  const handleItemClick = (e: React.MouseEvent<HTMLUListElement>) => {
    const path = (e.target as HTMLLIElement).dataset.path;
    if (path === LOGOUT_ACTION) {
      handleLogout();
    } else if (path) {
      nav(path);
    }
    setOpened(false);
  };
  const isAuth = state === 'auth';

  const items = (isAuth ? authMenuItems : unAuthMenuItems).filter((item) => !role || item.scope.includes(role));

  return (
    <div className={isMobile ? 'component__mobile_menu' : 'component__desktop_menu'}>
      {!isMobile && <MenuOutlined className="desktop_menu__icon" onClick={() => setOpened((x) => !x)} />}
      <ul
        style={{ gridTemplateColumns: isMobile ? `repeat(${items.length}, 1fr)` : undefined }}
        className={cn(isMobile ? 'mobile_menu__items' : 'desktop_menu__items', { menu_items__shown: opened })}
        onClick={handleItemClick}
        onMouseLeave={() => setOpened(false)}
      >
        {items.map((props, i) => (
          <MenuItem key={i} {...props} />
        ))}
      </ul>
    </div>
  );
};

export default Menu;
