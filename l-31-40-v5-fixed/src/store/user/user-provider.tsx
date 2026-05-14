import {UserContext} from "./user-context.ts";
import {type ReactNode, useEffect, useLayoutEffect, useRef, useState} from "react";
import type {
	SignInFormValuesType,
	SignUpFormValuesType,
	UpdateUserProfileValuesType,
	UserContextType,
	UserType
} from "../../types/user.ts";
import {signIn} from "../../utils/api/requests/sign-in.ts";
import {useNavigate} from "react-router";
import {signUp} from "../../utils/api/requests/sign-up.ts";
import {getMe} from "../../utils/api/requests/me.ts";
import {App} from "antd";

// Inner component that uses App context (message/notification)
const UserProviderInner = ({children}: { children: ReactNode }) => {
	const {message} = App.useApp();
	const navigate = useNavigate();
	const [user, setUser] = useState<UserType | undefined>(undefined);
	const [isInitialized, setIsInitialized] = useState(false);

	// pendingNavigation: where to go after user state settles
	const pendingNav = useRef<string | null>(null);

	// After user state updates AND we have a pending nav, navigate
	useEffect(() => {
		if (pendingNav.current) {
			navigate(pendingNav.current);
			pendingNav.current = null;
		}
	}, [user]);

	const sign_in = async (data: SignInFormValuesType) => {
		const response = await signIn(data) as any;
		if (response instanceof Error) {
			message.error('Неверный логин или пароль');
		} else {
			localStorage.setItem('user', JSON.stringify(response));
			pendingNav.current = '/todos';
			setUser(response);
		}
	};

	const sign_up = async (data: SignUpFormValuesType) => {
		const response = await signUp(data) as any;
		if (response instanceof Error) {
			message.error('Email уже занят!');
		} else {
			localStorage.setItem('user', JSON.stringify(response));
			pendingNav.current = '/todos';
			setUser(response);
		}
	};

	const sign_out = async () => {
		localStorage.removeItem('user');
		setUser(undefined);
		navigate('/sign-in');
	};

	const update_user = async (data: UpdateUserProfileValuesType) => {
		setUser(prev => {
			if (prev) {
				const updatedUser = {...prev, ...data};
				localStorage.setItem('user', JSON.stringify(updatedUser));
				return updatedUser;
			}
			return prev;
		});
	};

	// Restore session on mount — useLayoutEffect to block first render
	useLayoutEffect(() => {
		getMe().then(u => {
			setUser(u);
			setIsInitialized(true);
		});
	}, []);

	const VALUES: UserContextType = {
		user,
		sign_in,
		sign_up,
		sign_out,
		update_user,
	};

	// Don't render children until we've checked localStorage —
	// prevents a flash where router thinks user is unauthorized
	if (!isInitialized) return null;

	return (
		<UserContext.Provider value={VALUES}>
			{children}
		</UserContext.Provider>
	);
};

// Outer wrapper provides AntD App context so message works
const UserProvider = ({children}: { children: ReactNode }) => (
	<UserProviderInner>
		{children}
	</UserProviderInner>
);

export default UserProvider;
