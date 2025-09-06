import { type ThemeConfig } from 'antd';

export const config: ThemeConfig = {
  token: {
    colorText: 'rgba(23, 35, 57, 1)',
    fontFamily: "'Montserrat', sans-serif",
  },
  components: {
    Table: {
      fontSize: 12,
      padding: 21,
      headerBg: 'rgba(23, 35, 57, 1)',
      headerColor: '#fff',

      colorBgContainer: '#f6f6f6',
    },
  },
};
