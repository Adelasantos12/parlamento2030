import { vueRouter } from 'storybook-vue3-router';
import ByEasyNavbar from '@/components/Navbar/Navbar.vue';

const customRoutes = [
  {
    path: '/',
    name: 'home',
    component: ByEasyNavbar,
  },
  {
    path: '/alerts',
    name: 'alerts',
    component: ByEasyNavbar,
  },
  {
    path: '/about',
    name: 'about',
    component: ByEasyNavbar,
  },
  {
    path: '/dashboard',
    name: 'dashboard',
    component: ByEasyNavbar,
  },
  {
    path: '/deputies',
    name: 'deputies',
    component: ByEasyNavbar,
  },
  {
    path: '/ods',
    name: 'ods',
    component: ByEasyNavbar,
  },
  {
    path: '/search',
    name: 'search',
    component: ByEasyNavbar,
  },
];

// More on how to set up stories at: https://storybook.js.org/docs/vue/writing-stories/introduction
export default {
  title: 'Example/ByEasyNavbar',
  component: ByEasyNavbar,
  decorators: [vueRouter(customRoutes)],
  tags: ['autodocs'],

  argTypes: {
    links: {
      type: 'array',
    },
    disclaimerLink: {
      type: 'object',
    },
    preImage: {
      type: 'string',
    },
    logo: {
      type: 'string',
    },
  },
};

// More on writing stories with args: https://storybook.js.org/docs/vue/writing-stories/args
export const Primary = {
  args: {
    links: [
      { route: 'search', name: 'Buscar', condition: true },
      { route: 'ods', name: 'ODS', condition: true },
      { route: 'deputies', name: 'Parlamentarios', condition: true },
      { route: 'dashboard', name: 'Métricas', condition: true },
      { route: 'scanner', name: 'Escáner', condition: true, icon: 'open-blank', external: true },
      { route: 'alerts', name: 'Alertas', condition: false },
      { route: 'about', name: 'Acerca', condition: true },
    ],
    disclaimerLink: {
      route: 'about-en',
      name: '<img src="https://www.byeasy.app/img/uk.svg"> Learn more about this project in English',
      external: true,
    },
    preImage: 'https://www.byeasy.app/img/multicolor.jpg',
    logo: 'https://www.byeasy.app/img/logo.png',
  },
};
