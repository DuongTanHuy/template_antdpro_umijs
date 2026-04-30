import { defineConfig } from '@umijs/max';
import defaultSettings from './config/defaultSettings';

export default defineConfig({
  antd: {
    appConfig: {},
    configProvider: {
      variant: 'filled',
      theme: {
        token: {
          fontFamily: 'AlibabaSans, sans-serif',
        },
      },
    },
  },
  access: {},
  model: {},
  initialState: {},
  request: {},
  layout: {
    title: '@umijs/max',
    locale: true,
    ...defaultSettings,
  },
  locale: {
    default: 'zh-CN',
    antd: true,
    baseNavigator: true,
  },
  routes: [
    {
      path: '/',
      redirect: '/home',
    },
    {
      name: 'home',
      icon: 'home',
      path: '/home',
      component: './Home',
      access: 'canAdmin',
    },
    {
      name: 'access',
      icon: 'api',
      path: '/access',
      component: './Access',
      access: 'canUser',
    },
    {
      name: 'table',
      icon: 'table',
      path: '/table',
      component: './Table',
    },
    {
      path: '/user',
      layout: false,
      routes: [
        {
          name: 'login',
          path: '/user/login',
          component: './user/login',
        },
      ],
    },
    {
      component: '404',
      layout: false,
      path: './*',
    },
  ],
  npmClient: 'pnpm',
  utoopack: {},
  define: {
    __APP_VERSION__: '1.0.0',
  },
});
