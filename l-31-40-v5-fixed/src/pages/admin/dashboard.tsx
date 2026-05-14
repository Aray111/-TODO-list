import {Card, Col, Row, Typography} from "antd";
import {CheckSquareOutlined, CrownOutlined, FileTextOutlined, TeamOutlined} from "@ant-design/icons";

const stats = [
	{
		title: 'Пользователи',
		value: 42,
		icon: <TeamOutlined style={{fontSize: 22}}/>,
		gradient: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
		light: '#eef2ff',
		color: '#4f46e5',
	},
	{
		title: 'Задачи',
		value: 128,
		icon: <CheckSquareOutlined style={{fontSize: 22}}/>,
		gradient: 'linear-gradient(135deg, #059669, #0891b2)',
		light: '#ecfdf5',
		color: '#059669',
	},
	{
		title: 'Посты',
		value: 57,
		icon: <FileTextOutlined style={{fontSize: 22}}/>,
		gradient: 'linear-gradient(135deg, #7c3aed, #db2777)',
		light: '#fdf4ff',
		color: '#7c3aed',
	},
];

const Dashboard = () => (
	<div className="page-wide">
		<div style={{display: 'flex', alignItems: 'center', gap: 12, marginBottom: 32}}>
			<div style={{
				width: 44, height: 44,
				background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
				borderRadius: 12,
				display: 'flex', alignItems: 'center', justifyContent: 'center',
			}}>
				<CrownOutlined style={{color: 'white', fontSize: 20}}/>
			</div>
			<div>
				<Typography.Title level={2} style={{margin: 0, fontWeight: 700, letterSpacing: -0.5}}>
					Панель администратора
				</Typography.Title>
				<Typography.Text style={{color: '#9ca3af', fontSize: 13}}>
					Общая статистика системы
				</Typography.Text>
			</div>
		</div>

		<Row gutter={[20, 20]}>
			{stats.map(s => (
				<Col xs={24} sm={8} key={s.title}>
					<Card
						style={{
							borderRadius: 16,
							border: 'none',
							overflow: 'hidden',
							boxShadow: '0 4px 16px rgba(0,0,0,0.06)',
						}}
						styles={{body: {padding: 0}}}
					>
						<div style={{background: s.gradient, padding: '20px 24px 16px'}}>
							<div style={{
								width: 44, height: 44,
								background: 'rgba(255,255,255,0.2)',
								borderRadius: 12,
								display: 'flex', alignItems: 'center', justifyContent: 'center',
								color: 'white',
								marginBottom: 12,
							}}>
								{s.icon}
							</div>
							<div style={{color: 'rgba(255,255,255,0.75)', fontSize: 13, fontWeight: 500}}>
								{s.title}
							</div>
							<div style={{color: 'white', fontSize: 36, fontWeight: 700, lineHeight: 1.2}}>
								{s.value}
							</div>
						</div>
						<div style={{
							padding: '10px 24px',
							background: 'white',
							color: s.color,
							fontSize: 12, fontWeight: 500,
						}}>
							↑ 12% за последние 30 дней
						</div>
					</Card>
				</Col>
			))}
		</Row>
	</div>
);

export default Dashboard;
