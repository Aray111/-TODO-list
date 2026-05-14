import {Link, useLocation} from "react-router";
import {Button} from "antd";

const NotFound = () => {
	const {pathname} = useLocation();
	const isPost = pathname.includes('/posts');

	return (
		<div style={{
			display: 'flex', flexDirection: 'column',
			alignItems: 'center', justifyContent: 'center',
			minHeight: 'calc(100vh - 64px)', padding: '48px 20px',
			textAlign: 'center',
		}}>
			<div style={{
				fontSize: 80, fontWeight: 800,
				background: 'linear-gradient(135deg, #6366f1, #a78bfa)',
				WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
				lineHeight: 1, marginBottom: 16,
			}}>
				404
			</div>
			<div style={{fontSize: 40, marginBottom: 16}}>
				{isPost ? '📭' : '🧭'}
			</div>
			<div style={{fontSize: 20, fontWeight: 600, color: '#1f2937', marginBottom: 8}}>
				{isPost ? 'Пост не найден' : 'Страница не найдена'}
			</div>
			<div style={{color: '#9ca3af', fontSize: 14, marginBottom: 32}}>
				{isPost ? 'Возможно, пост был удалён или перемещён' : 'Такой страницы не существует'}
			</div>
			<Link to="/">
				<Button
					type="primary"
					size="large"
					style={{
						borderRadius: 10, height: 46, paddingInline: 28, fontWeight: 600,
						background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
						border: 'none',
					}}
				>
					На главную
				</Button>
			</Link>
		</div>
	);
};

export default NotFound;
