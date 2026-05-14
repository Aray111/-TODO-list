import {Link, useParams} from "react-router";
import {useLayoutEffect, useState} from "react";
import type {PostType} from "../types/post.ts";
import {getPostById} from "../utils/api/requests/get-post-by-id.ts";
import type {CommentType} from "../types/comment.ts";
import {getCommentsForPostId} from "../utils/api/requests/get-comments-for-post-id.ts";
import {Alert, Avatar, Skeleton, Typography} from "antd";
import {ArrowLeftOutlined, CommentOutlined, MailOutlined} from "@ant-design/icons";
import {MOCK_POSTS} from "../utils/api/mock-data/posts.ts";

const PostDetailsPage = () => {
	const {postId} = useParams();
	const [post, setPost] = useState<PostType | null>(null);
	const [comments, setComments] = useState<CommentType[]>([]);
	const [isPendingPost, setIsPendingPost] = useState(true);
	const [isPendingComments, setIsPendingComments] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useLayoutEffect(() => {
		if (!postId) return;
		setIsPendingPost(true);
		setError(null);
		getPostById(postId)
			.then(data => setPost(data))
			.catch(() => setError('Пост не найден или был удалён'))
			.finally(() => setIsPendingPost(false));
		getCommentsForPostId(postId)
			.then(data => setComments(data ?? []))
			.finally(() => setIsPendingComments(false));
	}, [postId]);

	return (
		<div className="page">
			<Link
				to="/posts"
				style={{
					display: 'inline-flex', alignItems: 'center', gap: 6,
					color: '#6b7280', fontSize: 14, marginBottom: 24,
					textDecoration: 'none',
					padding: '6px 12px',
					background: 'white',
					border: '1px solid #e5e7eb',
					borderRadius: 8,
					transition: 'all 0.15s',
				}}
			>
				<ArrowLeftOutlined/> Назад к постам
			</Link>

			{error ? (
				<Alert type="error" message={error} showIcon style={{borderRadius: 10}}/>
			) : isPendingPost ? (
				<div style={{background: 'white', border: '1px solid #e5e7eb', borderRadius: 14, padding: 28}}>
					<Skeleton active paragraph={{rows: 6}}/>
				</div>
			) : post ? (
				<>
					{/* Post body */}
					<div style={{
						background: 'white',
						border: '1px solid #e5e7eb',
						borderRadius: 16,
						overflow: 'hidden',
						marginBottom: 24,
					}}>
						{/* Post accent header */}
						<div style={{
							background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
							padding: '24px 28px',
						}}>
							<div style={{
								display: 'inline-block',
								background: 'rgba(255,255,255,0.18)',
								color: 'white',
								borderRadius: 6,
								padding: '2px 10px',
								fontSize: 12,
								fontWeight: 600,
								marginBottom: 10,
							}}>
								Пост #{postId}
							</div>
							<Typography.Title
								level={3}
								style={{color: 'white', margin: 0, lineHeight: 1.4, fontWeight: 700}}
							>
								{post.title}
							</Typography.Title>
						</div>
						<div style={{padding: '24px 28px'}}>
							<Typography.Paragraph
								style={{fontSize: 15, lineHeight: 1.8, color: '#374151', margin: 0}}
							>
								{post.body}
							</Typography.Paragraph>
						</div>
					</div>

					{/* Comments */}
					<div>
						<div style={{
							display: 'flex', alignItems: 'center', gap: 8,
							marginBottom: 16,
						}}>
							<CommentOutlined style={{color: '#6b7280', fontSize: 16}}/>
							<Typography.Text style={{fontWeight: 600, color: '#374151', fontSize: 15}}>
								Комментарии
							</Typography.Text>
							<div className="stat-chip" style={{background: '#f3f4f6', color: '#6b7280'}}>
								{comments.length}
							</div>
						</div>

						<div style={{display: 'flex', flexDirection: 'column', gap: 10}}>
							{isPendingComments
								? [...Array(3)].map((_, i) => (
									<div key={i} className="comment-card">
										<Skeleton active avatar paragraph={{rows: 1}}/>
									</div>
								))
								: comments.map(comment => (
									<div key={comment.id} className="comment-card">
										<div style={{display: 'flex', gap: 12, alignItems: 'flex-start'}}>
											<Avatar
												size={36}
												style={{
													background: `hsl(${(comment.id * 47) % 360}, 55%, 55%)`,
													flexShrink: 0,
													fontWeight: 600,
													fontSize: 14,
												}}
											>
												{comment.name[0]?.toUpperCase()}
											</Avatar>
											<div style={{flex: 1, minWidth: 0}}>
												<div style={{display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4}}>
													<Typography.Text strong style={{fontSize: 13, color: '#1f2937'}}>
														{comment.name}
													</Typography.Text>
													<Typography.Text style={{fontSize: 12, color: '#9ca3af'}}>
														<MailOutlined style={{marginRight: 3}}/>{comment.email}
													</Typography.Text>
												</div>
												<Typography.Paragraph
													style={{margin: 0, fontSize: 13, color: '#4b5563', lineHeight: 1.6}}
												>
													{comment.body}
												</Typography.Paragraph>
											</div>
										</div>
									</div>
								))
							}
						</div>
					</div>

					{/* Related posts */}
					<div style={{marginTop: 28, padding: '20px', background: 'white', border: '1px solid #e5e7eb', borderRadius: 12}}>
						<Typography.Text style={{color: '#9ca3af', fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5}}>
							Читайте также
						</Typography.Text>
						<div style={{display: 'flex', flexDirection: 'column', gap: 4, marginTop: 12}}>
							{MOCK_POSTS
								.filter(p => p.id !== Number(postId))
								.slice(0, 5)
								.map(p => (
								<Link
									key={p.id}
									to={`/posts/${p.id}`}
									style={{
										display: 'flex', alignItems: 'center', gap: 8,
										padding: '7px 8px', borderRadius: 8,
										textDecoration: 'none',
									}}
								>
									<span style={{
										flexShrink: 0,
										background: '#eef2ff', color: '#6366f1',
										borderRadius: 5, padding: '1px 7px',
										fontSize: 11, fontWeight: 600,
									}}>#{p.id}</span>
									<span style={{fontSize: 13, color: '#4b5563', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap'}}>
										{p.title}
									</span>
								</Link>
							))}
						</div>
					</div>
				</>
			) : null}
		</div>
	);
};

export default PostDetailsPage;
