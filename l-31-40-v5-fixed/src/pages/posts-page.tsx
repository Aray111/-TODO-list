import {useLayoutEffect, useMemo, useState} from "react";
import type {PostType} from "../types/post.ts";
import {getPosts} from "../utils/api/requests/get-posts.ts";
import {Link} from "react-router";
import {Alert, Input, Skeleton, Typography} from "antd";
import {useDebounce} from "../hooks/use-debounce.ts";
import {ArrowRightOutlined, FileTextOutlined, SearchOutlined} from "@ant-design/icons";

const PostsPage = () => {
	const [search, setSearch] = useState('');
	const debounced = useDebounce(search, 500);
	const [posts, setPosts] = useState<PostType[]>([]);
	const [isPending, setIsPending] = useState(true);
	const [error, setError] = useState<string | null>(null);

	const filtered = useMemo(() => (
		debounced
			? posts.filter(p =>
				p.title.toLowerCase().includes(debounced.toLowerCase()) ||
				p.body.toLowerCase().includes(debounced.toLowerCase())
			)
			: posts
	), [debounced, posts]);

	useLayoutEffect(() => {
		getPosts()
			.then(data => setPosts(data.posts ?? []))
			.catch(() => setError('Не удалось загрузить посты.'))
			.finally(() => setIsPending(false));
	}, []);

	return (
		<div className="page">
			{/* Header */}
			<div className="section-header">
				<div className="section-title">
					<div className="section-icon" style={{background: 'linear-gradient(135deg, #ecfdf5, #d1fae5)'}}>
						<FileTextOutlined style={{color: '#059669', fontSize: 20}}/>
					</div>
					<div>
						<Typography.Title level={2} style={{margin: 0, fontWeight: 700, letterSpacing: -0.5}}>
							Посты
						</Typography.Title>
						{!isPending && (
							<Typography.Text style={{color: '#9ca3af', fontSize: 13}}>
								{filtered.length} {debounced ? 'найдено' : 'публикаций'}
							</Typography.Text>
						)}
					</div>
				</div>
				{!isPending && (
					<div className="stat-chip" style={{background: '#ecfdf5', color: '#059669'}}>
						{filtered.length}
					</div>
				)}
			</div>

			{/* Search */}
			<div className="search-bar" style={{marginBottom: 20}}>
				<Input
					prefix={<SearchOutlined style={{color: '#9ca3af'}}/>}
					placeholder="Поиск по заголовку или тексту..."
					value={search}
					onChange={e => setSearch(e.target.value)}
					size="large"
					allowClear
					style={{borderRadius: 12, background: 'white'}}
				/>
			</div>

			{error ? (
				<Alert type="error" message={error} showIcon style={{borderRadius: 10}}/>
			) : (
				<div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
					{isPending
						? [...Array(6)].map((_, i) => (
							<div key={i} className="post-card">
								<Skeleton active paragraph={{rows: 2}}/>
							</div>
						))
						: !filtered.length ? (
							<div style={{textAlign: 'center', padding: '56px 0', color: '#d1d5db'}}>
								<FileTextOutlined style={{fontSize: 44, marginBottom: 12, display: 'block'}}/>
								<Typography.Text style={{color: '#9ca3af', fontSize: 15}}>
									{debounced ? `По запросу «${debounced}» ничего не найдено` : 'Посты не найдены'}
								</Typography.Text>
							</div>
						) : filtered.map(post => (
							<div key={post.id} className="post-card">
								<div style={{
									display: 'inline-block',
									background: '#f3f4f6',
									color: '#6b7280',
									borderRadius: 6,
									padding: '2px 8px',
									fontSize: 12,
									fontWeight: 500,
									marginBottom: 10,
								}}>
									#{post.id}
								</div>
								<Typography.Title
									level={5}
									style={{margin: '0 0 8px', color: '#111827', fontWeight: 600, lineHeight: 1.4}}
								>
									{post.title}
								</Typography.Title>
								<Typography.Paragraph
									style={{margin: '0 0 14px', color: '#6b7280', fontSize: 13, lineHeight: 1.6}}
									ellipsis={{rows: 2}}
								>
									{post.body}
								</Typography.Paragraph>
								<Link
									to={`/posts/${post.id}`}
									style={{
										color: '#4f46e5',
										fontWeight: 500,
										fontSize: 13,
										display: 'inline-flex',
										alignItems: 'center',
										gap: 4,
									}}
								>
									Читать пост <ArrowRightOutlined style={{fontSize: 11}}/>
								</Link>
							</div>
						))
					}
				</div>
			)}
		</div>
	);
};

export default PostsPage;
