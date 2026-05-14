import {loadTodos, saveTodos} from "./todos-storage.ts";

export async function deleteTodo(id: number): Promise<boolean> {
	const all = loadTodos();
	const next = all.filter(t => t.id !== id);
	if (next.length === all.length) return false;
	saveTodos(next);
	return true;
}