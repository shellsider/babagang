<script>
	import { onMount } from 'svelte';
	import DelhiMap from '$lib/components/DelhiMap.svelte';
	import CrewList from '$lib/components/CrewList.svelte';
	import HeistTable from '$lib/components/HeistTable.svelte';
	import { ongoing, activity, scanner } from '$lib/data/hq.js';

	let line = 0;
	let now = new Date();
	const ist = (opts) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', ...opts }).format(now);
	$: time = ist({ hour: '2-digit', minute: '2-digit' });
	$: hour = +ist({ hour: 'numeric', hour12: false });
	$: greeting = hour < 5 ? 'Late night' : hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

	onMount(() => {
		const id = setInterval(() => (now = new Date()), 15000);
		const radio = setInterval(() => (line = (line + 1) % scanner.length), 5000);
		return () => (clearInterval(id), clearInterval(radio));
	});
</script>

<svelte:head><title>HQ · BabaGang</title></svelte:head>

<div class="bar">
	<h1>{greeting}, <em>Baba.</em></h1>
	<div class="meta">
		<span>Delhi <b>{time}</b></span>
		<span class="chip"><i></i>{#key line}<span class="radio">{scanner[line]}</span>{/key}</span>
	</div>
</div>

<div class="grid">
	<div class="mapcell"><DelhiMap /></div>

	<section class="panel">
		<h2>Where the crew is <a href="/hq/crew">Crew</a></h2>
		<CrewList />
	</section>

	<section class="panel">
		<h2>Last night's log <a href="/hq/activities">All activity</a></h2>
		<ol class="log">
			{#each activity.filter((a) => a.day === 'Last night') as a}
				<li><time>{a.time}</time><span><b>{a.who}</b> {a.text}</span></li>
			{/each}
		</ol>
	</section>

	<section class="panel wide">
		<h2>Ongoing heists <a href="/hq/heists">All heists</a></h2>
		<HeistTable heists={ongoing} />
	</section>
</div>

<style>
	.meta { display: flex; gap: 18px; align-items: center; font-size: 0.88rem; letter-spacing: 0.08em; color: var(--bone-dim); text-transform: uppercase; }
	.meta b { font-family: var(--typed); font-weight: 400; color: var(--bone); letter-spacing: 0; font-size: 1rem; }
	.chip { display: inline-flex; align-items: center; gap: 8px; border: 1px solid var(--desk-line); padding: 6px 10px; }
	.radio { display: inline-block; text-transform: none; letter-spacing: 0.02em; font-family: var(--typed); animation: tune 0.6s steps(6) both; }
	@keyframes tune { from { opacity: 0; filter: blur(3px); clip-path: inset(0 100% 0 0); } }
	.chip i { width: 8px; height: 8px; border-radius: 50%; background: var(--neon); box-shadow: 0 0 0 3px rgba(52, 224, 208, 0.18); }
	.grid { display: grid; grid-template-columns: minmax(0, 1.5fr) minmax(340px, 1fr); gap: 20px; }
	.mapcell { grid-row: span 2; display: grid; min-height: 560px; }
	.wide { grid-column: 1 / -1; }
	@media (max-width: 1100px) {
		.grid { grid-template-columns: 1fr; }
		.mapcell { grid-row: auto; min-height: 0; }
	}
	@media (max-width: 640px) {
		.meta { flex-wrap: wrap; }
		/* room for two lines so the page doesn't jump each time the radio changes */
		.chip { width: 100%; min-height: calc(3em + 14px); }
	}
</style>
