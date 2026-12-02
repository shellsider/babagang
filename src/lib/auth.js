// ponytail: credentials live in code on purpose; this is a for-fun site, not real security.
const EMAIL = 'babagang@gmail.com';
const PASSWORD = 'babagang123';
const KEY = 'babagang:in';

export function logIn(email, password) {
	const ok = email.trim().toLowerCase() === EMAIL && password === PASSWORD;
	if (ok) localStorage.setItem(KEY, '1');
	return ok;
}

export const isLoggedIn = () => localStorage.getItem(KEY) === '1';
export const logOut = () => localStorage.removeItem(KEY);
