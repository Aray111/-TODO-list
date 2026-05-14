import type {SignInFormValuesType} from "../../../types/user.ts";

export async function signIn(data: SignInFormValuesType) {
	const {email, password} = data;

	const existingUsers = JSON.parse(localStorage.getItem('registered_users') ?? '[]');
	const user = existingUsers.find((u: {email: string; password: string}) =>
		u.email === email && u.password === password
	);

	if (!user) {
		return new Error('User not found');
	}

	const {password: _p, ...userWithoutPassword} = user;
	return userWithoutPassword;
}
