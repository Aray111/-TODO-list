import type {PostType} from "../../../types/post.ts";
import {MOCK_POSTS} from "../mock-data/posts.ts";

type ResponseType = {
	posts: PostType[];
}

export async function getPosts(): Promise<ResponseType> {
	// Используем русские mock-данные вместо jsonplaceholder (данные на латинице)
	return {posts: MOCK_POSTS};
}
