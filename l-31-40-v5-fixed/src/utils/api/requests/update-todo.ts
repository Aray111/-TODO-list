import type {TodoType, UpdateTodoBodyType} from "../../../types/todo.ts";
import {loadTodos, saveTodos} from "./todos-storage.ts";

export async function updateTodo(id: number, body: UpdateTodoBodyType): Promise<TodoType> {
	const all = loadTodos();
	let updated: TodoType | undefined;
	const next = all.map(t => {
		if (t.id === id) {
			updated = {...t, ...body};
			return updated;
		}
		return t;
	});
	if (!updated) throw new Error(`Todo ${id} not found`);
	saveTodos(next);
	return updated;
}