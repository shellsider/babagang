<script>
	import { crew } from '$lib/data/hq.js';

	export let heists = [];
	export let showPlan = false;

	const names = (ids) => ids.map((id) => crew.find((c) => c.id === id).name).join(', ');
</script>

{#if heists.length}
	<table class="table">
		<thead>
			<tr><th>Operation</th><th>Target</th><th>Area</th><th>Crew</th><th>Phase</th>{#if showPlan}<th>The plan</th>{/if}</tr>
		</thead>
		<tbody>
			{#each heists as h (h.name)}
				<tr>
					<td class="op">{h.name}</td>
					<td data-label="Target">{h.target}</td>
					<td data-label="Area" class="typed">{h.area}</td>
					<td data-label="Crew">{names(h.crew)}</td>
					<td><div class="phase">{h.phase} <span class="track" class:done={h.phase === 'Done'} role="progressbar" aria-label="{h.name} progress" aria-valuenow={h.progress} aria-valuemin="0" aria-valuemax="100"><i style:width="{h.progress}%"></i></span></div></td>
					{#if showPlan}<td data-label="Plan" class="plan">{h.plan}</td>{/if}
				</tr>
			{/each}
		</tbody>
	</table>
{:else}
	<p class="empty">No jobs here. Suspiciously quiet.</p>
{/if}

<style>
	.plan { font-family: var(--typed); font-size: 0.9rem; color: var(--ink-soft); max-width: 34ch; }
	.empty { font-family: var(--typed); color: var(--ink-soft); padding: 12px 0; }
</style>
