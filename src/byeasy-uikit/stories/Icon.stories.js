import ByEasyIcon from '@/components/Icon/Icon.vue';

// More on how to set up stories at: https://storybook.js.org/docs/vue/writing-stories/introduction
export default {
  title: 'Example/ByEasyIcon',
  component: ByEasyIcon,
  tags: ['autodocs'],

  argTypes: {
    icon: {
      type: 'text',
    },
    icon: {
      type: 'text',
    },
  },
};

// More on writing stories with args: https://storybook.js.org/docs/vue/writing-stories/args
export const Primary = {
  args: {
    icon: 'close',
    color: '#dbdbdb',
  },
};
