import type {CommentType} from "../../../types/comment.ts";
import {MOCK_COMMENTS} from "../mock-data/posts.ts";

export async function getCommentsForPostId(id: number | string): Promise<CommentType[]> {
	return MOCK_COMMENTS.filter(c => c.postId === Number(id));
}
