import type { TodoType } from '../../../types/todo.ts';

function getStorageKey(email: string): string {
	return `todos_${email}`;
}

function getCurrentUserEmail(): string | null {
	const raw = localStorage.getItem('user');
	if (!raw) return null;
	try {
		const user = JSON.parse(raw);
		return user?.email ?? null;
	} catch {
		return null;
	}
}

export function loadTodos(): TodoType[] {
	const email = getCurrentUserEmail();
	if (!email) return [];
	const raw = localStorage.getItem(getStorageKey(email));
	if (!raw) return [];
	try {
		return JSON.parse(raw) as TodoType[];
	} catch {
		return [];
	}
}

export function saveTodos(todos: TodoType[]): void {
	const email = getCurrentUserEmail();
	if (!email) return;
	localStorage.setItem(getStorageKey(email), JSON.stringify(todos));
}
