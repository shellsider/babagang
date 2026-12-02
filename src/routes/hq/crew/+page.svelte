<script>
	import { crew, heists, activity, skHop } from '$lib/data/hq.js';
	import { member } from '$lib/data/gang.js';
</script>

<svelte:head><title>Crew · BabaGang</title></svelte:head>

<div class="bar"><h1>Crew</h1></div>

<div class="cards">
	{#each crew as c (c.id)}
		{@const m = member(c.id)}
		{@const jobs = heists.filter((h) => h.phase !== 'Done' && h.crew.includes(c.id))}
		{@const last = activity.find((a) => a.who === c.name)}
		<article class="panel">
			<img src={m.image} alt="{m.role}, {c.name}" loading="lazy" style:object-position={m.imagePosition} />
			<div class="body">
				<h2>{c.name}</h2>
				<p class="role">{m.role}</p>
				<span class="status s-{c.kind}">{c.status}</span>
				<dl>
					<div><dt>Last seen</dt><dd>{c.id === 'sk' ? `Signal bouncing · ${$skHop.area}` : `${c.area} · ${c.seen}`}</dd></div>
					<div><dt>On the job</dt><dd>{jobs.map((j) => j.name).join(', ') || 'Nothing. Lying low.'}</dd></div>
					{#if last}<div><dt>Latest</dt><dd>{last.time} · {last.text}</dd></div>{/if}
				</dl>
			</div>
		</article>
	{/each}
</div>

<style>
	.cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 20px; }
	article { display: grid; grid-template-rows: auto 1fr; padding: 0; }
	img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; filter: grayscale(1) sepia(0.28) contrast(1.12); }
	.body { padding: 18px 20px 22px; }
	h2 { margin-bottom: 0; }
	.role { font-family: var(--display); font-style: italic; color: var(--ink-soft); margin-bottom: 12px; }
	dl { display: grid; gap: 10px; margin-top: 16px; padding-top: 14px; border-top: var(--rule); }
	dt { font-size: 0.76rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-soft); }
	dd { font-family: var(--typed); font-size: 0.95rem; }
</style>
