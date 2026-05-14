import {useUserStore} from "../store/user/hooks.ts";
import {Tag, Typography} from "antd";
import {CheckSquareOutlined, FileTextOutlined, LoginOutlined, UserAddOutlined} from "@ant-design/icons";
import {Link} from "react-router";

const HomePage = () => {
	const {user} = useUserStore();
	return (
		<div className="hero">
			<div className="hero-icon">⚡</div>

			<Typography.Title
				level={1}
				style={{margin: '0 0 10px', fontSize: 40, fontWeight: 700, letterSpacing: -1, color: '#111827'}}
			>
				AppLogo
			</Typography.Title>
			<Typography.Paragraph
				style={{fontSize: 17, color: '#6b7280', margin: '0 0 48px', lineHeight: 1.7}}
			>
				Управляйте задачами и читайте посты в одном месте
			</Typography.Paragraph>

			{user ? (
				<>
					<div style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, marginBottom: 40}}>
						<Typography.Text style={{fontSize: 18, fontWeight: 500, color: '#374151'}}>
							Здравствуйте, <strong>{user.name}</strong>! 👋
						</Typography.Text>
						<Tag
							color={user.role === 'admin' ? 'gold' : 'purple'}
							style={{borderRadius: 20, fontWeight: 500, fontSize: 12}}
						>
							{user.role}
						</Tag>
					</div>

					<div style={{display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap'}}>
						<Link to="/todos" className="feature-card">
							<div style={{
								width: 56, height: 56,
								background: 'linear-gradient(135deg, #eef2ff, #e0e7ff)',
								borderRadius: 14,
								display: 'flex', alignItems: 'center', justifyContent: 'center',
								margin: '0 auto 14px',
							}}>
								<CheckSquareOutlined style={{fontSize: 26, color: '#4f46e5'}}/>
							</div>
							<Typography.Title level={5} style={{margin: '0 0 4px', color: '#111827'}}>
								Мои задачи
							</Typography.Title>
							<Typography.Text style={{color: '#9ca3af', fontSize: 13}}>
								Управляйте делами
							</Typography.Text>
						</Link>

						<Link to="/posts" className="feature-card">
							<div style={{
								width: 56, height: 56,
								background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)',
								borderRadius: 14,
								display: 'flex', alignItems: 'center', justifyContent: 'center',
								margin: '0 auto 14px',
							}}>
								<FileTextOutlined style={{fontSize: 26, color: '#059669'}}/>
							</div>
							<Typography.Title level={5} style={{margin: '0 0 4px', color: '#111827'}}>
								Посты
							</Typography.Title>
							<Typography.Text style={{color: '#9ca3af', fontSize: 13}}>
								Читайте материалы
							</Typography.Text>
						</Link>
					</div>
				</>
			) : (
				<div style={{display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap'}}>
					<Link to="/sign-in">
						<button style={{
							display: 'flex', alignItems: 'center', gap: 8,
							background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
							color: 'white', border: 'none', borderRadius: 12,
							padding: '12px 28px', fontSize: 15, fontWeight: 600,
							cursor: 'pointer', boxShadow: '0 4px 14px rgba(79,70,229,0.35)',
							transition: 'all 0.2s',
						}}>
							<LoginOutlined/> Войти
						</button>
					</Link>
					<Link to="/sign-up">
						<button style={{
							display: 'flex', alignItems: 'center', gap: 8,
							background: 'white', color: '#4f46e5',
							border: '1.5px solid #c7d2fe', borderRadius: 12,
							padding: '12px 28px', fontSize: 15, fontWeight: 600,
							cursor: 'pointer', transition: 'all 0.2s',
						}}>
							<UserAddOutlined/> Регистрация
						</button>
					</Link>
				</div>
			)}
		</div>
	);
};

export default HomePage;
