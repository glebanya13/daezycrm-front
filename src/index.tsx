import 'antd/dist/reset.css';
import { ConfigProvider, ThemeConfig } from 'antd';
import { Provider } from 'react-redux';
import React from 'react';
import ReactDOM from 'react-dom/client';
import Routing from './index.routing';
import { StyleProvider } from '@ant-design/cssinjs';
import { store } from './store';

const colors = {
  primary: '#f93c00'
} as const;

const theme: ThemeConfig = {
  token: {
    colorPrimary: colors.primary,
    fontFamily: 'Ubuntu, sans-serif',
    colorLink: colors.primary,
    colorLinkHover: colors.primary,
    colorLinkActive: colors.primary,
    linkDecoration: 'underline',
  },
};

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <Provider store={store}>
    <ConfigProvider theme={theme}>
      <StyleProvider hashPriority="low">
        <Routing />
      </StyleProvider>
    </ConfigProvider>
  </Provider>
);
