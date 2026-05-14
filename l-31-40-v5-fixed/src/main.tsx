import {lazy, StrictMode, Suspense} from 'react'
import {createRoot} from 'react-dom/client'
import './index.css'
import {HashRouter} from "react-router";
import UserProvider from "./store/user/user-provider.tsx";
import {App as AntApp, ConfigProvider, Spin} from "antd";
import ruRU from "antd/locale/ru_RU";

const App = lazy(() => import('./App.tsx'));

const Fallback = () => (
	<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f8f9ff'}}>
		<Spin size="large"/>
	</div>
);

createRoot(document.getElementById('root')!).render(
	<StrictMode>
		<ConfigProvider
			locale={ruRU}
			theme={{
				token: {
					colorPrimary: '#4f46e5',
					colorPrimaryHover: '#6366f1',
					colorPrimaryActive: '#3730a3',
					colorSuccess: '#10b981',
					colorError: '#ef4444',
					colorWarning: '#f59e0b',
					colorInfo: '#3b82f6',
					borderRadius: 10,
					borderRadiusLG: 14,
					borderRadiusSM: 6,
					fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
					fontSize: 14,
					fontSizeLG: 16,
					lineHeight: 1.6,
					colorBgContainer: '#ffffff',
					colorBgLayout: '#f8f9ff',
					colorBorder: '#e5e7eb',
					colorBorderSecondary: '#f3f4f6',
					colorTextBase: '#111827',
					colorTextSecondary: '#6b7280',
					colorTextTertiary: '#9ca3af',
					boxShadow: '0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.06)',
					boxShadowSecondary: '0 4px 12px rgba(0,0,0,0.10)',
					controlHeight: 40,
					controlHeightLG: 48,
				},
				components: {
					Layout: {
						bodyBg: '#f8f9ff',
						headerBg: '#0f172a',
						headerHeight: 64,
					},
					Button: {
						primaryShadow: '0 2px 8px rgba(79,70,229,0.25)',
						fontWeight: 500,
					},
					Card: {
						boxShadow: '0 1px 3px rgba(0,0,0,0.06)',
					},
					Input: {
						activeShadow: '0 0 0 3px rgba(79,70,229,0.12)',
					},
					Menu: {
						darkItemBg: 'transparent',
						darkItemHoverBg: 'rgba(255,255,255,0.08)',
						darkItemSelectedBg: 'rgba(79,70,229,0.85)',
						itemSelectedColor: '#ffffff',
					},
				},
			}}
		>
			<AntApp>
				<HashRouter>
					<UserProvider>
						<Suspense fallback={<Fallback/>}>
							<App/>
						</Suspense>
					</UserProvider>
				</HashRouter>
			</AntApp>
		</ConfigProvider>
	</StrictMode>,
)
