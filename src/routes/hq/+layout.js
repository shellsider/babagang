import { redirect } from '@sveltejs/kit';
import { isLoggedIn } from '$lib/auth.js';

export const ssr = false;

export function load({ url }) {
	if (!isLoggedIn()) redirect(307, `/login?next=${encodeURIComponent(url.pathname)}`);
}
