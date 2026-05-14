import type {SignUpFormValuesType} from "../../../types/user.ts";

export async function signUp(data: SignUpFormValuesType) {
	const {email, name} = data;

	// Check if user already exists in localStorage
	const existingUsers = JSON.parse(localStorage.getItem('registered_users') ?? '[]');
	const alreadyExists = existingUsers.find((u: {email: string}) => u.email === email);
	if (alreadyExists) {
		return new Error('this email already exists');
	}

	// Determine role
	const role = email.includes('admin') ? 'admin' : 'user';

	const newUser = {
		id: Date.now(),
		name: name || email.split('@')[0],
		email,
		role,
		avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(email)}`,
		password: data.password,
	};

	// Save to registered users list
	existingUsers.push(newUser);
	localStorage.setItem('registered_users', JSON.stringify(existingUsers));

	// Return without password
	const {password: _p, ...userWithoutPassword} = newUser;
	return userWithoutPassword;
}
