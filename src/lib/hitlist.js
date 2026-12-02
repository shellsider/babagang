import { writable } from 'svelte/store';

// ponytail: saved in this browser only (localStorage). Each phone/laptop keeps its own list;
// a shared list needs a small backend (e.g. a Firebase/Supabase table).
const KEY = 'babagang:hitlist';

// status: 'wanted' | 'settled' | 'struck'
const starter = [
	{ id: 1, name: 'The Insta Commenter', alias: '@notafan_99', offence: 'Commented badly on Baba’s Instagram post.', seen: 'Mayur Vihar', bounty: 50000, danger: 'Annoying', assigned: 'Bali', status: 'wanted' },
	{ id: 2, name: 'Golgappa Uncle', alias: 'Sharma ji', offence: 'Gave Baba 5 golgappas and charged for 6.', seen: 'Lajpat Nagar', bounty: 10000, danger: 'Dangerous', assigned: 'Baba', status: 'wanted' },
	{ id: 3, name: 'The Wi-Fi Thief', alias: 'Neighbour, 2nd floor', offence: 'Has been on Silent Killer’s Wi-Fi for three months.', seen: 'Hauz Khas', bounty: 25000, danger: 'Harmless', assigned: 'Silent Killer', status: 'settled' }
];

function load() {
	try {
		const saved = JSON.parse(localStorage.getItem(KEY));
		// older saves used `settled: true/false`
		return saved ? saved.map((h) => ({ ...h, status: h.status ?? (h.settled ? 'settled' : 'wanted') })) : starter;
	} catch {
		return starter;
	}
}

export const hitlist = writable(typeof localStorage === 'undefined' ? starter : load());

hitlist.subscribe((list) => {
	try {
		localStorage.setItem(KEY, JSON.stringify(list));
	} catch {
		// private mode or SSR: list just won't persist
	}
});
