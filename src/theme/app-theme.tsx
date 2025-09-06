import { ConfigProvider } from 'antd';
import type { FC, PropsWithChildren } from 'react';
import { config } from './theme.config';

export const AppTheme: FC<PropsWithChildren> = ({ children }) => <ConfigProvider theme={config}>{children}</ConfigProvider>;
