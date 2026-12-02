<script>
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { logIn, isLoggedIn } from '$lib/auth.js';

	let email = '';
	let password = '';
	let error = '';
	let misses = 0;
	let tries = 0; // replays the shake on every failed submit
	const burns = [
		'Wrong email or password. Nobody here knows you.',
		'Still wrong. Baba is getting impatient.',
		'Silent Killer has your IP address now.',
		'Bali has been told where you live.'
	];

	// Back to the HQ page they were heading for. Only HQ paths, so ?next= can't send anyone off-site.
	const next = () => {
		const n = new URLSearchParams(location.search).get('next');
		return n?.startsWith('/hq') ? n : '/hq';
	};

	onMount(() => {
		if (isLoggedIn()) goto(next(), { replaceState: true });
	});

	function submit() {
		tries++;
		if (!email.trim() || !password) error = 'Both boxes. Baba doesn’t do guesswork.';
		else if (logIn(email, password)) goto(next());
		else error = burns[Math.min(misses++, burns.length - 1)];
	}
</script>

<svelte:head><title>Members only · BabaGang</title></svelte:head>

<main class="login">
	<a class="back" href="/#files">← Back to the files</a>
	<form class="card" on:submit|preventDefault={submit} novalidate>
		<span class="stamp">Members only</span>
		<h1>The back room.</h1>
		<p class="sub">Say who you are. Baba is listening.</p>
		<label for="em">Email</label>
		<input id="em" type="email" autocomplete="username" bind:value={email} />
		<label for="pw">Password</label>
		<input id="pw" type="password" autocomplete="current-password" bind:value={password} />
		{#key tries}<p class="err" class:shake={tries} role="alert">{error}</p>{/key}
		<button class="btn" type="submit">Enter HQ</button>
		<p class="hint">Forgot the password? Ask Baba. Nicely.</p>
	</form>
</main>

<style>
	.login { min-height: 100svh; display: grid; place-items: center; padding: 90px 16px; background: radial-gradient(ellipse at 50% 35%, #5b1216 0%, var(--oxblood-deep) 65%); position: relative; }
	.login::before { content: ''; position: absolute; inset: 0; background: var(--noise); opacity: 0.6; pointer-events: none; }
	.back { position: absolute; top: 24px; left: clamp(16px, 4vw, 56px); font-size: 0.85rem; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; opacity: 0.8; }
	.back:hover { opacity: 1; }
	.card { position: relative; width: min(440px, 100%); background: var(--paper), var(--bone); color: var(--ink); padding: 40px 36px 34px; box-shadow: 0 40px 80px -30px rgba(0, 0, 0, 0.8); }
	.card::after { content: ''; position: absolute; inset: 8px; border: 1px solid rgba(27, 20, 20, 0.28); pointer-events: none; }
	h1 { font-family: var(--display); font-weight: 900; font-size: 2.6rem; line-height: 1; }
	.sub { font-family: var(--display); font-style: italic; font-size: 1.15rem; color: var(--ink-soft); margin: 8px 0 28px; }
	label { display: block; font-size: 0.8rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--ink-soft); margin-bottom: 6px; }
	input { position: relative; z-index: 1; width: 100%; font-family: var(--typed); font-size: 1.05rem; color: var(--ink); background: transparent; border: 0; border-bottom: 1.5px solid var(--ink); padding: 8px 2px; margin-bottom: 22px; border-radius: 0; caret-color: var(--blood); }
	input:focus { border-bottom-color: var(--blood); background: rgba(155, 27, 31, 0.05); }
	/* two lines reserved so a long burn doesn't push the button down */
	.err { font-family: var(--typed); color: var(--blood); font-size: 0.95rem; margin: -8px 0 16px; min-height: 3em; }
	.hint { font-family: var(--typed); font-size: 0.88rem; color: var(--ink-soft); margin-top: 16px; text-align: center; }
	.shake { animation: shake 0.4s cubic-bezier(0.36, 0.07, 0.19, 0.97) both; }
	@keyframes shake { 20%, 60% { transform: translateX(-6px); } 40%, 80% { transform: translateX(6px); } }
	.btn { position: relative; z-index: 1; width: 100%; background: var(--oxblood); border-color: var(--oxblood); color: var(--bone); margin-top: 6px; }
	.btn:hover { background: var(--oxblood-ink); color: var(--bone); }
	.card .stamp { position: absolute; top: -18px; right: clamp(-14px, calc((100vw - 480px) / -4), -4px); color: var(--brass); background: var(--oxblood-ink); transform: rotate(8deg); font-size: 0.8rem; -webkit-mask-image: none; mask-image: none; }
</style>
