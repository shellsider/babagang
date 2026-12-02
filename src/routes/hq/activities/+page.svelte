<script>
	import { activity, crew } from '$lib/data/hq.js';

	let who = 'Everyone';
	$: shown = activity.filter((a) => who === 'Everyone' || a.who === who);
	$: days = [...new Set(shown.map((a) => a.day))];
</script>

<svelte:head><title>Activity · BabaGang</title></svelte:head>

<div class="bar">
	<h1>Activity</h1>
	<div class="tabs" role="group" aria-label="Filter by crew member">
		{#each ['Everyone', ...crew.map((c) => c.name)] as name}
			<button aria-pressed={who === name} on:click={() => (who = name)}>{name}</button>
		{/each}
	</div>
</div>

<div class="days">
	{#each days as day}
		<section class="panel">
			<h2>{day}</h2>
			<ol class="log">
				{#each shown.filter((a) => a.day === day) as a}
					<li><time>{a.time}</time><span><b>{a.who}</b> {a.text}</span></li>
				{/each}
			</ol>
		</section>
	{:else}
		<section class="panel"><p class="empty">Nothing logged. Silent Killer probably wiped it.</p></section>
	{/each}
</div>

<style>
	.days { display: grid; gap: 20px; max-width: 860px; }
	.empty { font-family: var(--typed); color: var(--ink-soft); }
</style>
