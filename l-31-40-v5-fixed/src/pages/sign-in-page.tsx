import {Button, Form, Input, Typography} from "antd";
import {LockOutlined, MailOutlined} from "@ant-design/icons";
import {useUserStore} from "../store/user/hooks.ts";
import type {SignInFormValuesType} from "../types/user.ts";
import {NavLink} from "react-router";

const SignInPage = () => {
	const {sign_in} = useUserStore();

	return (
		<div className="auth-page">
			<div className="auth-card" style={{
				background: 'white',
				borderRadius: 20,
				boxShadow: '0 20px 60px rgba(79,70,229,0.12), 0 4px 16px rgba(0,0,0,0.06)',
				overflow: 'hidden',
			}}>
				{/* Top gradient band */}
				<div style={{
					background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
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
					}}>⚡</div>
					<Typography.Title level={3} style={{color: 'white', margin: 0, fontWeight: 700}}>
						Добро пожаловать
					</Typography.Title>
					<Typography.Text style={{color: 'rgba(255,255,255,0.7)', fontSize: 14}}>
						Войдите в свой аккаунт
					</Typography.Text>
				</div>

				{/* Form area */}
				<div style={{padding: '28px 32px 32px'}}>
					<Form
						layout="vertical"
						onFinish={(values: SignInFormValuesType) => sign_in(values)}
						autoComplete="off"
						requiredMark={false}
					>
						<Form.Item
							label={<span style={{fontWeight: 500, color: '#374151'}}>Email</span>}
							name="email"
							rules={[{required: true, type: 'email', message: 'Введите корректный email'}]}
						>
							<Input
								prefix={<MailOutlined style={{color: '#a5b4fc'}}/>}
								placeholder="you@example.com"
								size="large"
								style={{borderRadius: 10}}
							/>
						</Form.Item>
						<Form.Item
							label={<span style={{fontWeight: 500, color: '#374151'}}>Пароль</span>}
							name="password"
							rules={[{required: true, message: 'Введите пароль'}]}
						>
							<Input.Password
								prefix={<LockOutlined style={{color: '#a5b4fc'}}/>}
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
									background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
									border: 'none',
									boxShadow: '0 4px 14px rgba(79,70,229,0.35)',
								}}
							>
								Войти в аккаунт
							</Button>
						</Form.Item>
					</Form>

					<div style={{textAlign: 'center', marginTop: 20}}>
						<Typography.Text style={{color: '#9ca3af'}}>Нет аккаунта? </Typography.Text>
						<NavLink to="/sign-up" style={{color: '#4f46e5', fontWeight: 500}}>
							Зарегистрироваться →
						</NavLink>
					</div>
				</div>
			</div>
		</div>
	);
};

export default SignInPage;
