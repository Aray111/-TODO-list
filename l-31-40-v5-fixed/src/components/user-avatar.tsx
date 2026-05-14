import {Avatar, Badge, Dropdown} from "antd";
import {CrownOutlined, LogoutOutlined, UserOutlined} from "@ant-design/icons";
import {useUserStore} from "../store/user/hooks.ts";
import {useNavigate} from "react-router";
import type {MenuProps} from "antd";

const UserAvatar = () => {
	const {user, sign_out} = useUserStore();
	const navigate = useNavigate();

	if (!user) return null;

	const initials = user.name.split(' ').slice(0, 2).map(n => n[0]?.toUpperCase()).join('');

	const items: MenuProps['items'] = [
		{
			key: 'info',
			label: (
				<div style={{padding: '4px 0', minWidth: 180}}>
					<div style={{fontWeight: 600, color: '#111827', fontSize: 14}}>{user.name}</div>
					<div style={{color: '#9ca3af', fontSize: 12, marginTop: 1}}>{user.email}</div>
				</div>
			),
			disabled: true,
			style: {cursor: 'default'},
		},
		{type: 'divider'},
		{
			key: 'profile',
			icon: <UserOutlined style={{color: '#6366f1'}}/>,
			label: 'Мой профиль',
			onClick: () => navigate('/profile'),
		},
		...(user.role === 'admin' ? [{
			key: 'admin',
			icon: <CrownOutlined style={{color: '#f59e0b'}}/>,
			label: 'Администратор',
			onClick: () => navigate('/admin/dashboard'),
		}] : []),
		{type: 'divider' as const},
		{
			key: 'logout',
			icon: <LogoutOutlined/>,
			label: 'Выйти из аккаунта',
			danger: true,
			onClick: sign_out,
		},
	];

	return (
		<Dropdown
			menu={{items}}
			placement="bottomRight"
			trigger={['click']}
			overlayStyle={{minWidth: 220}}
		>
			<Badge dot status="success" offset={[-3, 3]}>
				<Avatar
					src={user.avatar}
					size={38}
					className="user-avatar-btn"
					style={{
						backgroundColor: '#6366f1',
						fontWeight: 600,
						fontSize: 15,
						cursor: 'pointer',
					}}
				>
					{initials}
				</Avatar>
			</Badge>
		</Dropdown>
	);
};

export default UserAvatar;
