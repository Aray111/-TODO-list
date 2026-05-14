import {useState} from "react";
import {Button, Input} from "antd";
import {PlusOutlined} from "@ant-design/icons";
import type React from "react";

type CreateTodoProps = {
	onCreateTodo: (title: string) => Promise<void>
}

const CreateTodo = ({onCreateTodo}: CreateTodoProps) => {
	const [isPending, setIsPending] = useState(false);
	const [title, setTitle] = useState('');

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		if (!title.trim()) return;
		setIsPending(true);
		try {
			await onCreateTodo(title.trim());
			setTitle('');
		} finally {
			setIsPending(false);
		}
	};

	return (
		<form onSubmit={handleSubmit} className="add-todo-form" style={{marginBottom: 20}}>
			<div style={{display: 'flex'}}>
				<Input
					disabled={isPending}
					placeholder="Новая задача... (Enter для добавления)"
					value={title}
					onChange={e => setTitle(e.target.value)}
					size="large"
					style={{
						flex: 1,
						borderRadius: '12px 0 0 12px',
						borderRight: 'none',
						height: 48,
						fontSize: 14,
					}}
				/>
				<Button
					type="primary"
					htmlType="submit"
					loading={isPending}
					icon={<PlusOutlined/>}
					disabled={!title.trim()}
					style={{
						borderRadius: '0 12px 12px 0',
						height: 48,
						minWidth: 120,
						fontWeight: 600,
						background: isPending || !title.trim() ? undefined : 'linear-gradient(135deg, #4f46e5, #7c3aed)',
						border: 'none',
						boxShadow: title.trim() ? '0 2px 8px rgba(79,70,229,0.25)' : 'none',
					}}
				>
					Добавить
				</Button>
			</div>
		</form>
	);
};

export default CreateTodo;
