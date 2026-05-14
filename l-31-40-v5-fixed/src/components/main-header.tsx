import {useLocation, useNavigate} from "react-router";
import {useUserStore} from "../store/user/hooks.ts";
import UserAvatar from "./user-avatar.tsx";
import {Menu} from "antd";
import {CheckSquareOutlined, FileTextOutlined, HomeOutlined, LoginOutlined} from "@ant-design/icons";

const MainHeader = () => {
	const {user} = useUserStore();
	const navigate = useNavigate();
	const {pathname} = useLocation();

	const getSelectedKey = () => {
		if (pathname === '/') return 'home';
		if (pathname.startsWith('/todos')) return 'todos';
		if (pathname.startsWith('/posts')) return 'posts';
		return '';
	};

	const menuItems = [
		{key: 'home', icon: <HomeOutlined/>, label: 'Главная', onClick: () => navigate('/')},
		...(user ? [
			{key: 'todos', icon: <CheckSquareOutlined/>, label: 'Задачи', onClick: () => navigate('/todos')},
			{key: 'posts', icon: <FileTextOutlined/>, label: 'Посты', onClick: () => navigate('/posts')},
		] : [
			{key: 'signin', icon: <LoginOutlined/>, label: 'Войти', onClick: () => navigate('/sign-in')},
		]),
	];

	return (
		<header className="app-header">
			<div className="app-logo" onClick={() => navigate('/')}>
				<div className="logo-icon">⚡</div>
				<span>AppLogo</span>
			</div>

			<Menu
				theme="dark"
				mode="horizontal"
				selectedKeys={[getSelectedKey()]}
				style={{
					flex: 1,
					background: 'transparent',
					border: 'none',
					minWidth: 0,
					lineHeight: '62px',
				}}
				items={menuItems}
			/>

			<UserAvatar/>
		</header>
	);
};

export default MainHeader;
