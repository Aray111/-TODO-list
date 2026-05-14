import type {TodoType} from "../../../types/todo.ts";
import {loadTodos, saveTodos} from "./todos-storage.ts";

export async function createTodo(title: string): Promise<TodoType> {
	const all = loadTodos();
	const newTodo: TodoType = {
		id: Date.now(),
		title,
		completed: false,
		userId: 0,
	};
	saveTodos([newTodo, ...all]);
	return newTodo;
}