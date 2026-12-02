import gangLeader from '$lib/baba.webp';
import bali from '$lib/bali.webp';
import silentKiller from '$lib/sk.webp';
import babaThumb from '$lib/baba-thumb.webp';
import baliThumb from '$lib/bali-thumb.webp';
import skThumb from '$lib/sk-thumb.webp';

// The three members. Bios are kept word for word.
export const members = [
	{
		id: 'baba',
		role: 'Gang Leader',
		alias: 'BABA',
		turf: 'Delhi, Punjab',
		status: 'At large',
		stamp: 'Most wanted',
		image: gangLeader,
		thumb: babaThumb,
		imagePosition: 'center top',
		bio: `He is a very maliciously dangerous guy. Most wanted in Delhi, in total he has killed 32 people in various gang wars. Don’t go on his looks—he is a master in various fighting styles like jiu-jitsu, Muay Thai, and more.
    Once, he killed a guy at his home just for commenting badly on his Instagram post.
    He is known as “BABA” among many due to his badass style and personality in areas across Delhi and Punjab.`
	},
	{
		id: 'bali',
		role: 'Right Hand',
		alias: 'BALI',
		turf: 'East Delhi',
		status: 'At large',
		stamp: 'Bounty hunter',
		image: bali,
		thumb: baliThumb,
		bio: `His name is “BALI,” and he is considered a bounty hunter of the gang. Bali operates gang work mostly in “East Delhi.” Previously Bali was a trained bodyguard, but now he works with Baba gang.`
	},
	{
		id: 'sk',
		role: 'Gang Hacker',
		alias: 'Silent Killer',
		turf: 'Unknown',
		status: 'Untraceable',
		stamp: 'Untraceable',
		image: silentKiller,
		thumb: skThumb,
		imagePosition: '72% center',
		bio: `He is known as “Silent Killer” due to his amazing hacking skills. He is known for hacking police servers so the police can’t track the “Baba Gang.” He is considered the gang’s eyes and ears.`
	}
];

export const member = (id) => members.find((m) => m.id === id);
