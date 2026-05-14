import {useUserStore} from "../store/user/hooks.ts";
import {Avatar, Button, Input, message, Tag, Typography} from "antd";
import {useRef, useState, useCallback} from "react";
import {CameraOutlined, CloseOutlined, MailOutlined, SaveOutlined, UserOutlined} from "@ant-design/icons";
import type React from "react";

// Конвертируем файл в base64-строку для хранения в localStorage
const fileToDataUrl = (file: File): Promise<string> =>
	new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});

const ProfilePage = () => {
	const {user, update_user} = useUserStore();
	const inputRef = useRef<HTMLInputElement>(null);
	const [isDragging, setIsDragging] = useState(false);
	const [isSaving, setIsSaving] = useState(false);

	// Локальное состояние формы
	const [form, setForm] = useState({
		name: user?.name ?? '',
		avatar: user?.avatar ?? '',  // может быть URL или base64
	});

	// Превью выбранного файла (до сохранения)
	const [previewFile, setPreviewFile] = useState<File | null>(null);
	const [previewUrl, setPreviewUrl] = useState<string>('');

	const isNameModified = form.name !== user?.name;
	const isAvatarModified = form.avatar !== user?.avatar;
	const isModified = isNameModified || isAvatarModified || !!previewFile;
	const isEmpty = !form.name.trim();

	// Обработчик выбора файла — сразу конвертируем в base64
	const handleFileSelect = useCallback(async (file: File) => {
		if (!file.type.startsWith('image/')) {
			message.error('Пожалуйста, выберите изображение');
			return;
		}
		if (file.size > 5 * 1024 * 1024) {
			message.error('Файл слишком большой. Максимум 5 МБ');
			return;
		}
		// Создаём URL для превью
		const url = URL.createObjectURL(file);
		setPreviewFile(file);
		setPreviewUrl(url);
		// Конвертируем в base64 и кладём в форму
		const dataUrl = await fileToDataUrl(file);
		setForm(p => ({...p, avatar: dataUrl}));
	}, []);

	const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const file = e.target.files?.[0];
		if (file) handleFileSelect(file);
		if (inputRef.current) inputRef.current.value = '';
	};

	const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
		e.preventDefault();
		setIsDragging(false);
		const file = e.dataTransfer.files[0];
		if (file) handleFileSelect(file);
	};

	const clearPhoto = () => {
		setPreviewFile(null);
		setPreviewUrl('');
		setForm(p => ({...p, avatar: user?.avatar ?? ''}));
	};

	// Сохранение: обновляем контекст → localStorage
	const handleSubmit = async () => {
		setIsSaving(true);
		try {
			await update_user({name: form.name.trim(), avatar: form.avatar});
			setPreviewFile(null);
			// previewUrl освобождать не нужно — он уже не нужен
			message.success('Профиль успешно сохранён!');
		} catch {
			message.error('Не удалось сохранить профиль');
		} finally {
			setIsSaving(false);
		}
	};

	// Текущий аватар для отображения в шапке
	const displayAvatar = previewUrl || form.avatar || user?.avatar;

	return (
		<div className="page" style={{maxWidth: 620}}>
			<div className="profile-section">

				{/* ── Градиентная шапка ── */}
				<div className="profile-header">
					<div style={{position: 'relative'}}>
						<Avatar
							size={92}
							src={displayAvatar}
							style={{
								background: 'linear-gradient(135deg, #a5b4fc, #c4b5fd)',
								fontSize: 36, fontWeight: 700,
								border: '3px solid rgba(255,255,255,0.45)',
								boxShadow: '0 4px 16px rgba(0,0,0,0.2)',
							}}
						>
							{user?.name?.[0]?.toUpperCase()}
						</Avatar>
						{/* Кнопка-камера поверх аватара */}
						<button
							onClick={() => inputRef.current?.click()}
							title="Изменить фото"
							style={{
								position: 'absolute', bottom: 0, right: 0,
								width: 28, height: 28,
								background: 'white', borderRadius: '50%', border: 'none',
								cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
								boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
								color: '#4f46e5', transition: 'transform 0.15s',
							}}
						>
							<CameraOutlined style={{fontSize: 14}}/>
						</button>
					</div>
					<div style={{textAlign: 'center'}}>
						<Typography.Title level={4} style={{color: 'white', margin: '0 0 4px', fontWeight: 700}}>
							{user?.name}
						</Typography.Title>
						<Typography.Text style={{color: 'rgba(255,255,255,0.7)', fontSize: 13}}>
							{user?.email}
						</Typography.Text>
					</div>
					<Tag
						color={user?.role === 'admin' ? 'gold' : 'default'}
						style={{borderRadius: 20, fontWeight: 600, fontSize: 12}}
					>
						{user?.role === 'admin' ? '👑 Администратор' : '👤 Пользователь'}
					</Tag>
				</div>

				{/* ── Форма ── */}
				<div className="profile-body">

					{/* Имя */}
					<div style={{marginBottom: 18}}>
						<label style={{display: 'block', fontWeight: 600, color: '#374151', marginBottom: 6, fontSize: 14}}>
							Имя
						</label>
						<Input
							prefix={<UserOutlined style={{color: '#a5b4fc'}}/>}
							value={form.name}
							onChange={e => setForm(p => ({...p, name: e.target.value}))}
							size="large"
							placeholder="Ваше имя"
							style={{borderRadius: 10}}
						/>
					</div>

					{/* Email (только чтение) */}
					<div style={{marginBottom: 24}}>
						<label style={{display: 'block', fontWeight: 600, color: '#374151', marginBottom: 6, fontSize: 14}}>
							Email{' '}
							<span style={{color: '#9ca3af', fontWeight: 400, fontSize: 12}}>
								(только чтение)
							</span>
						</label>
						<Input
							prefix={<MailOutlined style={{color: '#a5b4fc'}}/>}
							value={user?.email ?? ''}
							readOnly
							size="large"
							style={{borderRadius: 10, background: '#fafafa', cursor: 'default'}}
						/>
					</div>

					{/* ── Зона загрузки фото ── */}
					<div style={{marginBottom: 20}}>
						<label style={{display: 'block', fontWeight: 600, color: '#374151', marginBottom: 8, fontSize: 14}}>
							Фото профиля
						</label>

						{/* Если файл выбран — показываем превью */}
						{previewFile ? (
							<div style={{
								border: '2px solid #c7d2fe',
								borderRadius: 12,
								overflow: 'hidden',
								background: 'white',
								marginBottom: 8,
							}}>
								<div style={{position: 'relative'}}>
									<img
										src={previewUrl}
										alt="Предпросмотр"
										style={{
											width: '100%', maxHeight: 200,
											objectFit: 'cover', display: 'block',
										}}
									/>
									{/* Кнопка удалить превью */}
									<button
										onClick={clearPhoto}
										style={{
											position: 'absolute', top: 8, right: 8,
											width: 28, height: 28, borderRadius: '50%',
											background: 'rgba(0,0,0,0.55)', border: 'none',
											color: 'white', cursor: 'pointer',
											display: 'flex', alignItems: 'center', justifyContent: 'center',
											fontSize: 12,
										}}
										title="Убрать фото"
									>
										<CloseOutlined/>
									</button>
								</div>
								<div style={{
									display: 'flex', alignItems: 'center', justifyContent: 'space-between',
									padding: '10px 14px', background: '#f8faff',
								}}>
									<div>
										<Typography.Text style={{fontSize: 13, color: '#374151', fontWeight: 500}}>
											{previewFile.name}
										</Typography.Text>
										<Typography.Text style={{fontSize: 12, color: '#9ca3af', marginLeft: 8}}>
											{(previewFile.size / 1024).toFixed(0)} КБ
										</Typography.Text>
									</div>
									<button
										onClick={() => inputRef.current?.click()}
										style={{
											border: '1px solid #c7d2fe', background: 'white',
											color: '#4f46e5', borderRadius: 8,
											padding: '4px 12px', cursor: 'pointer',
											fontSize: 12, fontWeight: 500,
										}}
									>
										Заменить
									</button>
								</div>
							</div>
						) : (
							/* Зона drag & drop */
							<div
								onClick={() => inputRef.current?.click()}
								onDrop={handleDrop}
								onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
								onDragLeave={e => { e.preventDefault(); setIsDragging(false); }}
								style={{
									minHeight: 120,
									border: `2px dashed ${isDragging ? '#6366f1' : '#d1d5db'}`,
									borderRadius: 12,
									background: isDragging ? '#eef2ff' : '#fafafa',
									cursor: 'pointer',
									display: 'flex', flexDirection: 'column',
									alignItems: 'center', justifyContent: 'center',
									gap: 10, transition: 'all 0.2s', padding: 20,
								}}
							>
								<div style={{
									width: 48, height: 48,
									background: '#e0e7ff', borderRadius: 12,
									display: 'flex', alignItems: 'center', justifyContent: 'center',
								}}>
									<CameraOutlined style={{fontSize: 22, color: '#6366f1'}}/>
								</div>
								<div style={{textAlign: 'center'}}>
									<Typography.Text style={{color: '#374151', fontSize: 14, fontWeight: 500, display: 'block'}}>
										{isDragging ? 'Отпустите файл здесь' : 'Нажмите или перетащите фото'}
									</Typography.Text>
									<Typography.Text style={{color: '#9ca3af', fontSize: 12}}>
										PNG, JPG, GIF до 5 МБ
									</Typography.Text>
								</div>
							</div>
						)}
					</div>

					<input
						ref={inputRef}
						type="file"
						accept="image/*"
						onChange={handleFileInputChange}
						hidden
					/>

					{/* ── Кнопка сохранить ── */}
					<Button
						type="primary"
						block
						size="large"
						disabled={!isModified || isEmpty}
						loading={isSaving}
						icon={isSaving ? undefined : <SaveOutlined/>}
						onClick={handleSubmit}
						style={{
							borderRadius: 10,
							height: 50,
							fontWeight: 600,
							fontSize: 15,
							background: (!isModified || isEmpty)
								? undefined
								: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
							border: 'none',
							boxShadow: (!isModified || isEmpty)
								? 'none'
								: '0 4px 16px rgba(79,70,229,0.35)',
						}}
					>
						{isSaving ? 'Сохранение...' : 'Сохранить изменения'}
					</Button>

					{/* Подсказка что кнопка станет активной */}
					{!isModified && (
						<Typography.Text
							style={{
								display: 'block', textAlign: 'center',
								color: '#9ca3af', fontSize: 12, marginTop: 10,
							}}
						>
							Измените имя или загрузите фото, чтобы сохранить
						</Typography.Text>
					)}
				</div>
			</div>
		</div>
	);
};

export default ProfilePage;
