import { readable } from 'svelte/store';

// Everything in HQ is made up for fun. Edit freely.
// Map positions are [longitude, latitude] inside Delhi.

export const crew = [
	{ id: 'baba', name: 'Baba', area: 'Moti Nagar, West Delhi', at: [77.142, 28.658], seen: '4 min ago', status: 'Holding court', kind: 'job', labelLeft: true },
	{ id: 'bali', name: 'Bali', area: 'Laxmi Nagar, East Delhi', at: [77.277, 28.63], seen: '1 min ago', status: 'On a bounty', kind: 'job' },
	{ id: 'sk', name: 'Silent Killer', area: 'Signal bouncing', at: null, seen: 'live', status: 'Online', kind: 'net' }
];

// Silent Killer never sits still; the map hops his pin through these.
export const skHops = [
	{ area: 'Hauz Khas?', at: [77.206, 28.549], labelLeft: true, labelDy: 44 },
	{ area: 'Rohini?', at: [77.115, 28.735] },
	{ area: 'Dwarka?', at: [77.03, 28.59] },
	{ area: 'Noida?', at: [77.36, 28.53], labelLeft: true, labelDy: 44 }, // label below-left, clear of the heist labels
	{ area: 'Gurugram?', at: [77.089, 28.495] }
];

// The hop SK is on right now, shared by the map, the crew list and the Crew page.
export const skHop = readable(skHops[0], (set) => {
	if (typeof matchMedia === 'undefined' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	let i = 0;
	const id = setInterval(() => set(skHops[(i = (i + 1) % skHops.length)]), 3200);
	return () => clearInterval(id);
});

// phase: Planning | Recon | In progress | Done
export const heists = [
	{ name: 'Metro Card', target: 'Unlimited-ride card server', area: 'Dwarka Sec 21', at: [77.058, 28.552], crew: ['sk'], phase: 'In progress', progress: 80, plan: 'Silent Killer is inside the server. Free rides for the gang, forever.' },
	{ name: 'Chole Bhature', target: 'Old Delhi spice vault', area: 'Chandni Chowk', at: [77.23, 28.656], crew: ['baba', 'sk'], phase: 'Recon', progress: 62, plan: 'Baba is casing the lane. The recipe leaves with us.', labelDy: -10 },
	{ name: 'Insta Comment', target: 'The commenter', area: 'Mayur Vihar', at: [77.296, 28.604], crew: ['bali'], phase: 'In progress', progress: 45, plan: 'Someone commented badly on Baba’s post. Bali is on it.', labelDy: 4 },
	{ name: 'Biryani Run', target: 'Midnight biryani convoy', area: 'Nizamuddin', at: [77.245, 28.589], crew: ['bali'], phase: 'Planning', progress: 20, plan: 'Intercept at 1 a.m. Extra raita.', labelDy: 20 },
	{ name: 'Golgappa Gold', target: 'The last plate in Lajpat', area: 'Lajpat Nagar', at: [77.243, 28.567], crew: ['baba', 'bali'], phase: 'Done', progress: 100, plan: 'Clean job. Nobody saw a thing.' },
	{ name: 'Blackout', target: 'Police CCTV grid, Sector 4', area: 'Rohini', at: [77.115, 28.735], crew: ['sk'], phase: 'Done', progress: 100, plan: 'Cameras looped for six hours. Untraceable.' }
];

export const ongoing = heists.filter((h) => h.phase !== 'Done');

// Newest first. day groups the Activities page.
export const activity = [
	{ day: 'Last night', time: '23:41', who: 'Silent Killer', text: 'closed Operation Blackout. Rohini CCTV looped for six hours.' },
	{ day: 'Last night', time: '23:12', who: 'Bali', text: 'checked in from Laxmi Nagar. Target spotted.' },
	{ day: 'Last night', time: '22:50', who: 'Baba', text: 'approved Operation Biryani Run.' },
	{ day: 'Last night', time: '22:05', who: 'Bali', text: 'dispatched after someone commented badly on Baba’s Instagram post.' },
	{ day: 'Last night', time: '20:15', who: 'Baba', text: 'is unimpressed. Reward on our heads still only ₹3 lakh.' },
	{ day: 'Night before', time: '02:30', who: 'Silent Killer', text: 'got into the Metro card server. Phase two tonight.' },
	{ day: 'Night before', time: '01:10', who: 'Bali', text: 'and Baba closed Operation Golgappa Gold.' },
	{ day: 'Night before', time: '21:45', who: 'Baba', text: 'held a meeting in Moti Nagar. Nobody was late twice.' },
	{ day: 'Night before', time: '19:00', who: 'Silent Killer', text: 'reports the police scanner is quiet. As usual.' }
];

// Fake police-radio chatter that cycles in the HQ header.
export const scanner = [
	'Police scanner: quiet',
	'Unit 7: “Lost them near ITO again.”',
	'Control: “Who is Silent Killer?” No answer.',
	'Unit 3: “Stopped for chole bhature. Back in 10.”',
	'Control: “Reward still ₹3 lakh. Any takers?”',
	'Unit 12: “CCTV in Rohini is… blank?”',
	'Gurugram PD: “Signal pinged Cyber City, then vanished.”'
];
