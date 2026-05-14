import type {TodoType} from "../types/todo.ts";
import {useState} from "react";
import {Button, Checkbox, Input, Modal, Typography} from "antd";
import {DeleteOutlined, EditOutlined, SaveOutlined} from "@ant-design/icons";

type TodoCardProps = {
	todo: TodoType
	toggleTodo: (id: number, completed: boolean) => Promise<void>
	updateTodoTitle: (id: number, title: string) => Promise<void>
	handleDeleteTodo: (id: number) => Promise<void>
}

const TodoCard = ({todo, toggleTodo, updateTodoTitle, handleDeleteTodo}: TodoCardProps) => {
	const [editTitle, setEditTitle] = useState(todo.title);
	const [isEditing, setIsEditing] = useState(false);
	const [isDeleting, setIsDeleting] = useState(false);
	const [isToggling, setIsToggling] = useState(false);
	const [isSaving, setIsSaving] = useState(false);

	const handleToggle = async () => {
		setIsToggling(true);
		await toggleTodo(todo.id, !todo.completed);
		setIsToggling(false);
	};

	const handleSaveTitle = async () => {
		if (!editTitle.trim() || editTitle === todo.title) {
			setIsEditing(false);
			return;
		}
		setIsSaving(true);
		await updateTodoTitle(todo.id, editTitle.trim());
		setIsSaving(false);
		setIsEditing(false);
	};

	const handleDelete = async () => {
		setIsDeleting(true);
		await handleDeleteTodo(todo.id);
	};

	return (
		<div className={`todo-item ${todo.completed ? 'completed' : ''}`} style={{opacity: isDeleting ? 0.4 : 1}}>
			<Checkbox
				checked={todo.completed}
				onChange={handleToggle}
				disabled={isToggling || isDeleting}
				style={{flexShrink: 0}}
			/>

			<Typography.Text
				style={{
					flex: 1,
					minWidth: 0,
					fontSize: 14,
					fontWeight: todo.completed ? 400 : 500,
					color: todo.completed ? '#d1d5db' : '#1f2937',
					textDecoration: todo.completed ? 'line-through' : 'none',
					overflow: 'hidden',
					textOverflow: 'ellipsis',
					whiteSpace: 'nowrap',
					transition: 'all 0.2s',
				}}
				title={todo.title}
			>
				{todo.title}
			</Typography.Text>

			<div style={{display: 'flex', gap: 4, flexShrink: 0}}>
				<Button
					type="text"
					size="small"
					icon={<EditOutlined style={{fontSize: 13}}/>}
					onClick={() => { setEditTitle(todo.title); setIsEditing(true); }}
					disabled={isDeleting}
					style={{
						color: '#9ca3af',
						borderRadius: 7,
						width: 30, height: 30,
					}}
				/>
				<Button
					type="text"
					size="small"
					danger
					icon={<DeleteOutlined style={{fontSize: 13}}/>}
					onClick={handleDelete}
					loading={isDeleting}
					style={{borderRadius: 7, width: 30, height: 30}}
				/>
			</div>

			<Modal
				title={
					<div style={{display: 'flex', alignItems: 'center', gap: 8}}>
						<EditOutlined style={{color: '#4f46e5'}}/>
						<span>Редактировать задачу</span>
					</div>
				}
				open={isEditing}
				onCancel={() => setIsEditing(false)}
				footer={[
					<Button key="cancel" onClick={() => setIsEditing(false)}>
						Отмена
					</Button>,
					<Button
						key="save"
						type="primary"
						icon={<SaveOutlined/>}
						loading={isSaving}
						onClick={handleSaveTitle}
						disabled={!editTitle.trim()}
						style={{background: 'linear-gradient(135deg, #4f46e5, #7c3aed)', border: 'none'}}
					>
						Сохранить
					</Button>,
				]}
				destroyOnHidden
			>
				<Input
					value={editTitle}
					onChange={e => setEditTitle(e.target.value)}
					onPressEnter={handleSaveTitle}
					size="large"
					placeholder="Название задачи"
					style={{marginTop: 8, borderRadius: 10}}
					autoFocus
				/>
			</Modal>
		</div>
	);
};

export default TodoCard;
