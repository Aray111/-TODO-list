import {useEffect, useState} from "react";
import type {TodoType} from "../types/todo.ts";
import {updateTodo} from "../utils/api/requests/update-todo.ts";
import {getTodos} from "../utils/api/requests/get-todos.ts";
import CreateTodo from "../components/create-todo.tsx";
import TodoCard from "../components/todo-card.tsx";
import {createTodo} from "../utils/api/requests/create-todo.ts";
import {deleteTodo} from "../utils/api/requests/delete-todo.ts";
import {Alert, Pagination, Select, Skeleton, Typography} from "antd";
import {CheckSquareOutlined} from "@ant-design/icons";

const TodoPage = () => {
	const [isPendingTodos, setIsPendingTodos] = useState(true);
	const [todos, setTodos] = useState<TodoType[]>([]);
	const [error, setError] = useState<string | null>(null);
	const [qParams, setQParams] = useState({page: 1, limit: 10, total: 0});

	const handlePageChange = (page: number) => setQParams(prev => ({...prev, page}));
	const handleLimitChange = (limit: number) => setQParams(prev => ({...prev, limit, page: 1}));

	const toggleTodo = async (id: number, completed: boolean) => {
		const upd = await updateTodo(id, {completed});
		setTodos(prev => prev.map(t => t.id === id ? {...t, completed: upd.completed} : t));
	};
	const updateTodoTitle = async (id: number, title: string) => {
		const upd = await updateTodo(id, {title});
		setTodos(prev => prev.map(t => t.id === id ? {...t, ...upd} : t));
	};
	const handleCreateTodo = async (title: string) => {
		const newTodo = await createTodo(title);
		setTodos(prev => [newTodo, ...prev]);
	};
	const handleDeleteTodo = async (id: number) => {
		if (await deleteTodo(id)) setTodos(prev => prev.filter(t => t.id !== id));
	};

	const handleGetTodos = () => {
		setIsPendingTodos(true);
		setError(null);
		getTodos(qParams)
			.then(data => {
				setTodos(data.todos ?? []);
				setQParams(prev => ({...prev, total: data.total || 0}));
			})
			.catch(() => setError('Не удалось загрузить задачи. Проверьте подключение.'))
			.finally(() => setIsPendingTodos(false));
	};

	useEffect(() => { handleGetTodos(); }, [qParams.page, qParams.limit]);

	const completedCount = todos.filter(t => t.completed).length;

	return (
		<div className="page">
			{/* Header */}
			<div className="section-header">
				<div className="section-title">
					<div className="section-icon" style={{background: 'linear-gradient(135deg, #eef2ff, #e0e7ff)'}}>
						<CheckSquareOutlined style={{color: '#4f46e5', fontSize: 20}}/>
					</div>
					<div>
						<Typography.Title level={2} style={{margin: 0, fontWeight: 700, letterSpacing: -0.5}}>
							Список задач
						</Typography.Title>
						{!isPendingTodos && todos.length > 0 && (
							<Typography.Text style={{color: '#9ca3af', fontSize: 13}}>
								{completedCount} из {todos.length} выполнено
							</Typography.Text>
						)}
					</div>
				</div>
				{!isPendingTodos && todos.length > 0 && (
					<div className="stat-chip">
						<span>{completedCount}/{todos.length}</span>
					</div>
				)}
			</div>

			<CreateTodo onCreateTodo={handleCreateTodo}/>

			{error ? (
				<Alert
					type="error"
					message={error}
					showIcon
					style={{borderRadius: 10}}
					action={
						<Typography.Link onClick={handleGetTodos} style={{color: '#4f46e5'}}>
							Повторить
						</Typography.Link>
					}
				/>
			) : (
				<div style={{display: 'flex', flexDirection: 'column', gap: 8}}>
					{isPendingTodos
						? [...Array(qParams.limit)].map((_, i) => (
							<div key={i} style={{
								background: 'white',
								border: '1px solid #e5e7eb',
								borderRadius: 12,
								padding: '14px 16px',
							}}>
								<Skeleton active paragraph={false} title={{width: `${50 + (i * 17) % 40}%`}}/>
							</div>
						))
						: (todos ?? []).map(todo => (
							<TodoCard
								key={todo.id}
								todo={todo}
								toggleTodo={toggleTodo}
								updateTodoTitle={updateTodoTitle}
								handleDeleteTodo={handleDeleteTodo}
							/>
						))
					}
				</div>
			)}

			{!isPendingTodos && !error && (
				<div className="pagination-row">
					<Pagination
						current={qParams.page}
						pageSize={qParams.limit}
						total={qParams.total}
						onChange={handlePageChange}
						showSizeChanger={false}
						showTotal={total => (
							<span style={{color: '#9ca3af', fontSize: 13}}>Всего {total}</span>
						)}
					/>
					<div style={{display: 'flex', alignItems: 'center', gap: 8}}>
						<Typography.Text style={{color: '#9ca3af', fontSize: 13}}>На странице:</Typography.Text>
						<Select
							value={qParams.limit}
							onChange={handleLimitChange}
							options={[5, 10, 25, 50].map(v => ({value: v, label: `${v}`}))}
							style={{width: 70}}
							size="small"
						/>
					</div>
				</div>
			)}
		</div>
	);
};

export default TodoPage;
