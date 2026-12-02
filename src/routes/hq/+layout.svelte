<script>
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { logOut } from '$lib/auth.js';
	import { ongoing, crew } from '$lib/data/hq.js';
	import { hitlist } from '$lib/hitlist.js';
	import ActNatural from '$lib/components/ActNatural.svelte';

	let natural = false;
	let leaving = false; // Leave HQ waits for a second click
	let leaveTimer;

	const links = [
		{ href: '/hq', label: 'Overview' },
		{ href: '/hq/heists', label: 'Heists', count: ongoing.length },
		{ href: '/hq/activities', label: 'Activity' },
		{ href: '/hq/crew', label: 'Crew', count: crew.length },
		{ href: '/hq/hitlist', label: 'Hit list' }
	];
	$: wanted = $hitlist.filter((h) => h.status === 'wanted').length;

	function leave() {
		clearTimeout(leaveTimer);
		if (!leaving) {
			leaving = true;
			leaveTimer = setTimeout(() => (leaving = false), 3000);
			return;
		}
		logOut();
		goto('/');
	}

	// Esc opens the panic screen, but never while someone is typing.
	function key(e) {
		if (e.key !== 'Escape') return;
		if (natural) natural = false;
		else if (!e.target.closest?.('input, textarea, select')) natural = true;
	}
</script>

<div class="hq">
	<aside class="rail">
		<a class="wordmark" href="/" title="Public site">BabaGang</a>
		<nav aria-label="HQ">
			{#each links as l}
				{@const n = l.href === '/hq/hitlist' ? wanted : l.count}
				<a href={l.href} aria-current={$page.url.pathname === l.href ? 'page' : undefined}>{l.label}{#if n}<span>{n}</span>{/if}</a>
			{/each}
		</nav>
		<div class="foot">
			<button class="panic" on:click={() => (natural = true)}><i></i>Act natural <kbd>Esc</kbd></button>
			<a class="pub" href="/">Public site</a>
			<button class="out" class:armed={leaving} on:click={leave}>{leaving ? 'Sure? Leave' : 'Leave HQ'}</button>
		</div>
	</aside>
	<main class="main"><slot /></main>
</div>

<svelte:window on:keydown={key} />
{#if natural}<ActNatural on:back={() => (natural = false)} />{/if}

<style>
	.hq { display: grid; grid-template-columns: 220px minmax(0, 1fr); min-height: 100svh; background: var(--desk); }
	.rail { background: var(--noise), var(--oxblood); padding: 26px 18px; display: flex; flex-direction: column; gap: 28px; position: sticky; top: 0; height: 100svh; }
	.rail .wordmark { font-size: 1.15rem; padding-left: 10px; }
	nav { display: grid; gap: 2px; }
	nav a { display: flex; justify-content: space-between; padding: 10px 12px; text-decoration: none; letter-spacing: 0.1em; text-transform: uppercase; font-size: 0.9rem; color: var(--bone-dim); }
	nav a:hover { background: rgba(0, 0, 0, 0.18); color: var(--bone); }
	nav a[aria-current] { background: var(--oxblood-ink); color: var(--bone); box-shadow: inset 2px 0 0 var(--brass); }
	nav a span { font-family: var(--typed); color: var(--brass-bright); letter-spacing: 0; }
	.foot { margin-top: auto; display: grid; gap: 10px; }
	.panic { display: flex; align-items: center; gap: 10px; font-size: 0.85rem; letter-spacing: 0.12em; text-transform: uppercase; background: var(--oxblood-ink); border: 1px solid transparent; color: var(--bone); padding: 10px 12px; text-align: left; }
	.panic:hover { border-color: var(--brass); }
	.panic i { width: 10px; height: 10px; border-radius: 50%; animation: siren 1s steps(1) infinite; }
	.panic kbd { margin-left: auto; font-family: var(--typed); font-size: 0.75rem; letter-spacing: 0; color: var(--bone-dim); border: 1px solid rgba(236, 227, 207, 0.35); padding: 0 5px; }
	@keyframes siren { 0% { background: #e0262c; box-shadow: 0 0 8px #e0262c; } 50% { background: #2d6bff; box-shadow: 0 0 8px #2d6bff; } }
	.pub { font-size: 0.85rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--bone-dim); padding: 6px 12px; text-decoration: none; }
	.pub:hover { color: var(--bone); text-decoration: underline; }
	.out { font-size: 0.85rem; letter-spacing: 0.12em; text-transform: uppercase; background: none; border: 1px solid rgba(236, 227, 207, 0.35); color: var(--bone-dim); padding: 10px 12px; text-align: left; }
	.out:hover { border-color: var(--brass); color: var(--bone); }
	.out.armed { background: var(--blood); border-color: var(--blood); color: var(--bone); }
	.main { padding: 26px clamp(16px, 2.4vw, 36px) 60px; min-width: 0; }
	.main :global(.bar) { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: end; justify-content: space-between; margin-bottom: 24px; }
	.main :global(.bar h1) { font-family: var(--display); font-weight: 800; font-size: clamp(1.8rem, 3vw, 2.6rem); line-height: 1; }
	.main :global(.bar h1 em) { font-weight: 500; }

	/* Phones: slim top bar, tabs along the bottom, panic button under the thumb. */
	@media (max-width: 900px) {
		.hq { grid-template-columns: 1fr; }
		.rail { z-index: 10; height: auto; flex-direction: row; align-items: center; justify-content: space-between; gap: 12px; padding: 10px 16px; }
		.rail .wordmark { padding-left: 0; }
		.foot { display: contents; }
		.pub { display: none; }
		.out { padding: 8px 12px; white-space: nowrap; }
		nav { position: fixed; inset: auto 0 0; z-index: 20; grid-template-columns: repeat(5, 1fr); gap: 0; background: var(--oxblood-ink); border-top: 1px solid var(--desk-line); padding-bottom: env(safe-area-inset-bottom); }
		nav a { position: relative; justify-content: center; align-items: center; min-height: 58px; padding: 8px 2px; font-size: 0.72rem; letter-spacing: 0.06em; text-align: center; }
		nav a[aria-current] { box-shadow: inset 0 2px 0 var(--brass); }
		nav a span { position: absolute; top: 5px; right: 6px; font-size: 0.72rem; }
		.panic { position: fixed; z-index: 20; right: 16px; bottom: calc(58px + 16px + env(safe-area-inset-bottom)); border: 1px solid var(--brass); border-radius: 999px; padding: 12px 18px; box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.85); }
		.panic kbd { display: none; }
		.main { padding-bottom: calc(58px + 96px + env(safe-area-inset-bottom)); }
	}
</style>
