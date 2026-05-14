import {PAGES} from "./pages.ts";
import {Navigate, Route, Routes} from "react-router";
import {Suspense} from "react";
import type {UserRoleType} from "./types/user.ts";
import {useUserStore} from "./store/user/hooks.ts";
import {Spin} from "antd";

const PageFallback = () => (
	<div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 300}}>
		<Spin size="large"/>
	</div>
);

const AppRouter = () => {
	const {user} = useUserStore();
	const userRole: UserRoleType = user?.role ?? 'unauthorized';
	const ROUTES = [...PAGES.common, ...PAGES[userRole]];

	return (
		<Routes>
			{ROUTES.map((page) => (
				<Route
					key={page.path}
					path={page.path}
					element={
						<Suspense fallback={<PageFallback/>}>
							<page.element/>
						</Suspense>
					}
				/>
			))}

			{/* Redirect logged-in users away from auth pages */}
			{user && (
				<>
					<Route path="/sign-in" element={<Navigate to="/" replace/>}/>
					<Route path="/sign-up" element={<Navigate to="/" replace/>}/>
				</>
			)}

			{/* Redirect unauthorized users from protected pages */}
			{!user && (
				<>
					<Route path="/todos" element={<Navigate to="/sign-in" replace/>}/>
					<Route path="/posts" element={<Navigate to="/sign-in" replace/>}/>
					<Route path="/posts/:postId" element={<Navigate to="/sign-in" replace/>}/>
					<Route path="/profile" element={<Navigate to="/sign-in" replace/>}/>
					<Route path="/admin/dashboard" element={<Navigate to="/sign-in" replace/>}/>
				</>
			)}
		</Routes>
	);
};

export default AppRouter;
