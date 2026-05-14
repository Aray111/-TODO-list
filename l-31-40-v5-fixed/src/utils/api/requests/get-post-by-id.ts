import type {PostType} from "../../../types/post.ts";
import {MOCK_POSTS} from "../mock-data/posts.ts";

export async function getPostById(id: number | string): Promise<PostType> {
	const post = MOCK_POSTS.find(p => p.id === Number(id));
	if (!post) throw new Error(`Пост #${id} не найден`);
	return post;
}
