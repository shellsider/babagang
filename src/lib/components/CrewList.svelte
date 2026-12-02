<script>
	import { crew, skHop } from '$lib/data/hq.js';
	import { member } from '$lib/data/gang.js';
</script>

<ul class="crew">
	{#each crew as c (c.id)}
		{@const m = member(c.id)}
		<li>
			<img src={m.thumb} alt="" width="56" height="56" style:object-position={m.imagePosition} />
			<div>
				<b>{c.name}</b>
				<small>{c.id === 'sk' ? `Signal bouncing · ${$skHop.area}` : `${c.area} · ${c.seen}`}</small>
			</div>
			<span class="status s-{c.kind}">{c.status}</span>
		</li>
	{/each}
</ul>

<style>
	.crew { list-style: none; padding: 0; display: grid; gap: 12px; }
	li { display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; gap: 14px; align-items: center; padding-bottom: 12px; border-bottom: var(--rule); }
	li:last-child { border-bottom: 0; padding-bottom: 0; }
	img { width: 56px; height: 56px; object-fit: cover; filter: grayscale(1) sepia(0.3) contrast(1.1); }
	b { font-family: var(--display); font-weight: 800; font-size: 1.12rem; display: block; line-height: 1.1; }
	small { display: block; font-family: var(--typed); font-size: 0.88rem; color: var(--ink-soft); }
	@media (max-width: 640px) {
		li { grid-template-columns: 56px minmax(0, 1fr); }
		.status { grid-column: 2; justify-self: start; }
	}
</style>
