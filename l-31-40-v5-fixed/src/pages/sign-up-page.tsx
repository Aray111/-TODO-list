import {Button, Form, Input, Typography} from "antd";
import {LockOutlined, MailOutlined, UserOutlined} from "@ant-design/icons";
import {NavLink} from "react-router";
import {useUserStore} from "../store/user/hooks.ts";
import type {SignUpFormValuesType} from "../types/user.ts";

const SignUpPage = () => {
	const {sign_up} = useUserStore();

	return (
		<div className="auth-page">
			<div className="auth-card" style={{
				background: 'white',
				borderRadius: 20,
				boxShadow: '0 20px 60px rgba(79,70,229,0.12), 0 4px 16px rgba(0,0,0,0.06)',
				overflow: 'hidden',
			}}>
				<div style={{
					background: 'linear-gradient(135deg, #059669 0%, #0891b2 100%)',
					padding: '32px 32px 28px',
					textAlign: 'center',
				}}>
					<div style={{
						width: 52, height: 52,
						background: 'rgba(255,255,255,0.18)',
						backdropFilter: 'blur(10px)',
						borderRadius: 14,
						display: 'inline-flex',
						alignItems: 'center',
						justifyContent: 'center',
						fontSize: 26,
						marginBottom: 14,
					}}>✨</div>
					<Typography.Title level={3} style={{color: 'white', margin: 0, fontWeight: 700}}>
						Создать аккаунт
					</Typography.Title>
					<Typography.Text style={{color: 'rgba(255,255,255,0.75)', fontSize: 14}}>
						Присоединяйтесь бесплатно
					</Typography.Text>
				</div>

				<div style={{padding: '28px 32px 32px'}}>
					<Form
						layout="vertical"
						onFinish={(values: SignUpFormValuesType) => sign_up(values)}
						autoComplete="off"
						requiredMark={false}
					>
						<Form.Item
							label={<span style={{fontWeight: 500, color: '#374151'}}>Имя</span>}
							name="name"
							rules={[{required: true, message: 'Введите ваше имя'}]}
						>
							<Input
								prefix={<UserOutlined style={{color: '#6ee7b7'}}/>}
								placeholder="Иван Иванов"
								size="large"
								style={{borderRadius: 10}}
							/>
						</Form.Item>
						<Form.Item
							label={<span style={{fontWeight: 500, color: '#374151'}}>Email</span>}
							name="email"
							rules={[{required: true, type: 'email', message: 'Введите корректный email'}]}
						>
							<Input
								prefix={<MailOutlined style={{color: '#6ee7b7'}}/>}
								placeholder="you@example.com"
								size="large"
								style={{borderRadius: 10}}
							/>
						</Form.Item>
						<Form.Item
							label={<span style={{fontWeight: 500, color: '#374151'}}>Пароль</span>}
							name="password"
							rules={[{required: true, min: 4, message: 'Минимум 4 символа'}]}
						>
							<Input.Password
								prefix={<LockOutlined style={{color: '#6ee7b7'}}/>}
								placeholder="••••••••"
								size="large"
								style={{borderRadius: 10}}
							/>
						</Form.Item>
						<Form.Item style={{marginBottom: 0}}>
							<Button
								type="primary"
								htmlType="submit"
								block
								size="large"
								style={{
									borderRadius: 10,
									height: 48,
									fontSize: 15,
									fontWeight: 600,
									background: 'linear-gradient(135deg, #059669, #0891b2)',
									border: 'none',
									boxShadow: '0 4px 14px rgba(5,150,105,0.3)',
								}}
							>
								Создать аккаунт
							</Button>
						</Form.Item>
					</Form>

					<div style={{textAlign: 'center', marginTop: 20}}>
						<Typography.Text style={{color: '#9ca3af'}}>Уже есть аккаунт? </Typography.Text>
						<NavLink to="/sign-in" style={{color: '#059669', fontWeight: 500}}>
							Войти →
						</NavLink>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignUpPage;
