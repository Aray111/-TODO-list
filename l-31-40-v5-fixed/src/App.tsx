import './App.css'
import {lazy, Suspense} from "react";
import AppRouter from "./app-router.tsx";
import {Layout} from "antd";

const MainHeader = lazy(() => import("./components/main-header.tsx"));

function App() {
	return (
		<Layout style={{minHeight: '100vh', background: '#f5f5f5'}}>
			<Suspense fallback={null}>
				<MainHeader/>
			</Suspense>
			<Layout.Content style={{background: '#f5f5f5'}}>
				<AppRouter/>
			</Layout.Content>
		</Layout>
	);
}

export default App;
