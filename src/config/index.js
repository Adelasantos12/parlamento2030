export default {
  SHORTNAME: import.meta.env.VITE_VUE_APP_SHORTNAME || 'byeasy',
  URL: import.meta.env.VITE_VUE_APP_BACKEND_URL || 'http://localhost:5000',
  USE_ALERTS: import.meta.env.VITE_VUE_APP_USE_ALERTS || false,
  KNOWLEDGEBASE: import.meta.env.VITE_KNOWLEDGEBASE || 'ods',
  MENU: [
    {
      route: 'search',
      name: 'Buscar',
      condition: true,
    },
    {
      route: 'ods',
      name: 'ODS',
      condition: true,
    },
    {
      route: 'deputies',
      name: 'Parlamentarios',
      condition: true,
    },
    {
      route: 'dashboard',
      name: 'Métricas',
      condition: true,
    },
    {
      route: 'scanner',
      name: 'Escáner',
      condition: true,
      icon: 'open-blank',
      external: true,
    },
    {
      route: 'alerts',
      name: 'Alertas',
      condition: false,
    },
    {
      route: 'about',
      name: 'Acerca',
      condition: true,
    },
  ],
  DISCLAIMER: {
    route: 'about-en',
    name: 'Learn more about this project in English',
    external: false,
  },
  LOGO: '',

  DEFAULT_PAGE_TITLE: 'ByEasy',
  DEFAULT_METATAGS: [
    {
      name: 'description',
      content:
        'ByEasy es una innovadora herramienta que rastrea, reúne y ofrece la información sobre la actividad parlamentaria relacionada con los Objetivos de Desarrollo Sostenible. Diseñada para superar los retos que plantea la naturaleza transversal de la Agenda 2030, ByEasy clasifica la información relacionada con los ODS gracias a un avanzado sistema automático de etiquetado masivo. Esta innovadora tecnología permite a los usuarios navegar por la actividad parlamentaria relacionada con los ODS a través de un buscador online, abierto y gratuito.',
    },
    {
      name: 'keywords',
      content:
        'transparencia, incidencia política, participación, investigación, periodismo de datos, política, parlamento, monitorización parlamentaria, ods, sdg, agenda 2030, objetivos de desarrollo sostenible, sustainable development goals',
    },
    {
      itemprop: 'image',
      content: '',
    },
    {
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      name: 'twitter:url',
      content: 'http://byeasy.io',
    },
    {
      name: 'twitter:title',
      content: 'ByEasy',
    },
    {
      name: 'twitter:description',
      content:
        'ByEasy es una innovadora herramienta que rastrea, reúne y ofrece la información sobre la actividad parlamentaria relacionada con los Objetivos de Desarrollo Sostenible.',
    },
    {
      name: 'twitter:creator',
      content: '@byeasy',
    },
    {
      name: 'twitter:image:src',
      content: '',
    },
    {
      property: 'og:title',
      content: 'ByEasy',
    },
    {
      property: 'og:type',
      content: 'website',
    },
    {
      property: 'og:url',
      content: 'http://www.byeasy.io',
    },
    {
      property: 'og:image',
      content: '',
    },
    {
      property: 'og:description',
      content:
        'ByEasy es una innovadora herramienta que rastrea, reúne y ofrece la información sobre la actividad parlamentaria relacionada con los Objetivos de Desarrollo Sostenible.',
    },
    {
      property: 'og:site_name',
      content: 'ByEasy',
    },
  ],
  STYLES: {
    topics: {
      'ODS 1 Fin de la pobreza': {
        shortname: 'ODS 1',
        color: '#eb1c2d',
        image: 'ods-1.svg',
        orgs_logos: [],
      },
      'ODS 2 Hambre cero': {
        shortname: 'ODS 2',
        color: '#d3a029',
        image: 'ods-2.svg',
        orgs_logos: [],
      },
      'ODS 3 Salud y bienestar': {
        shortname: 'ODS 3',
        color: '#4c9f38',
        image: 'ods-3.svg',
        orgs_logos: [],
      },
      'ODS 4 Educación de calidad': {
        shortname: 'ODS 4',
        color: '#c52333',
        image: 'ods-4.svg',
        orgs_logos: [],
      },
      'ODS 5 Igualdad de género': {
        shortname: 'ODS 5',
        color: '#ed4135',
        image: 'ods-5.svg',
        orgs_logos: [],
      },
      'ODS 6 Agua limpia y saneamiento': {
        shortname: 'ODS 6',
        color: '#00aed9',
        image: 'ods-6.svg',
        orgs_logos: [],
      },
      'ODS 7 Energía asequible y no contaminante': {
        shortname: 'ODS 7',
        color: '#fdb713',
        image: 'ods-7.svg',
        orgs_logos: [],
      },
      'ODS 8 Trabajo decente y crecimiento económico': {
        shortname: 'ODS 8',
        color: '#8f1838',
        image: 'ods-8.svg',
        orgs_logos: [],
      },
      'ODS 9 Industria, innovación e infraestructura': {
        shortname: 'ODS 9',
        color: '#f06a38',
        image: 'ods-9.svg',
        orgs_logos: [],
      },
      'ODS 10 Reducción de las desigualdades': {
        shortname: 'ODS 10',
        color: '#dd1367',
        image: 'ods-10.svg',
        orgs_logos: [],
      },
      'ODS 11 Ciudades y comunidades sostenibles': {
        shortname: 'ODS 11',
        color: '#f69c39',
        image: 'ods-11.svg',
        orgs_logos: [],
      },
      'ODS 12 Producción y consumo responsables': {
        shortname: 'ODS 12',
        color: '#cf8d2a',
        image: 'ods-12.svg',
        orgs_logos: [],
      },
      'ODS 13 Acción por el clima': {
        shortname: 'ODS 13',
        color: '#48773e',
        image: 'ods-13.svg',
        orgs_logos: [],
      },
      'ODS 14 Vida submarina': {
        shortname: 'ODS 14',
        color: '#007dbc',
        image: 'ods-14.svg',
        orgs_logos: [],
      },
      'ODS 15 Vida de ecosistemas terrestres': {
        shortname: 'ODS 15',
        color: '#5cb84d',
        image: 'ods-15.svg',
        orgs_logos: [],
      },
      'ODS 16 Paz, justicia e instituciones sólidas': {
        shortname: 'ODS 16',
        color: '#02558b',
        image: 'ods-16.svg',
        orgs_logos: [],
      },
      'ODS 17 Alianzas para lograr los objetivos': {
        shortname: 'ODS 17',
        color: '#183668',
        image: 'ods-17.svg',
        orgs_logos: [],
      },
      'no-topic': {
        shortname: 'Sin relación con la Agenda 2030',
      },
    },
    subtopics: {
      '1.1 Erradicar la pobreza extrema': {
        color: '#eb1c2d',
        image: 'ods-01.svg',
      },
      '1.2 Niveles nacionales de pobreza': {
        color: '#eb1c2d',
        image: 'ods-01.svg',
      },
    },
    defaultColor: '#cecece',
    defaultImage: 'placeholder.png',
  },
};
