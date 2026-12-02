<script>
	import HeistTable from '$lib/components/HeistTable.svelte';
	import { heists } from '$lib/data/hq.js';

	const filters = ['All', 'Ongoing', 'Done'];
	let filter = 'Ongoing';
	$: shown = heists.filter((h) => filter === 'All' || (filter === 'Done') === (h.phase === 'Done'));
</script>

<svelte:head><title>Heists · BabaGang</title></svelte:head>

<div class="bar">
	<h1>Heists</h1>
	<div class="tabs" role="group" aria-label="Filter heists">
		{#each filters as f}
			<button aria-pressed={filter === f} on:click={() => (filter = f)}>{f}</button>
		{/each}
	</div>
</div>

<section class="panel">
	<HeistTable heists={shown} showPlan />
</section>
