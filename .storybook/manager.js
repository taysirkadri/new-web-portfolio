import { themes } from '@storybook/theming';
import { addons } from '@storybook/addons';

addons.setConfig({
  theme: {
    ...themes.dark,
    brandImage: './icon.svg',
    brandTitle: 'Taysir Kadri Portfolio',
    brandUrl: 'https://halport-nu3.vercel.app',
  },
});
