import type {TodoType} from "../../../types/todo.ts";
import {loadTodos} from "./todos-storage.ts";

type ArgsType = {
	page: number;
	limit: number;
}

type ResponseType = {
	total: number;
	todos: TodoType[];
}

export async function getTodos(qParams: ArgsType): Promise<ResponseType> {
	const {page, limit} = qParams;
	const all = loadTodos();
	const start = (page - 1) * limit;
	const end = start + limit;
	return {
		total: all.length,
		todos: all.slice(start, end),
	};
}