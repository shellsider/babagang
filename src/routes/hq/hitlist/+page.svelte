<script>
	import { onMount, tick } from 'svelte';
	import { flip } from 'svelte/animate';
	import { hitlist } from '$lib/hitlist.js';
	import { crew } from '$lib/data/hq.js';

	const dangers = ['Harmless', 'Annoying', 'Dangerous', 'Extremely dangerous'];
	const blank = () => ({ name: '', alias: '', offence: '', seen: '', bounty: '', danger: 'Annoying', assigned: crew[0].name });
	let form = blank();
	let error = '';
	let filed = ''; // confirmation after adding
	let open = true; // the add form; starts folded away on phones
	let linger = []; // ids kept on screen briefly after a status change, so the stamp is seen
	const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
	onMount(() => (open = matchMedia('(min-width: 901px)').matches));
	let show = 'wanted';
	let striking = null; // id of the poster playing the strike-off animation
	let arming = null; // id whose Delete button is waiting for a second click
	let armTimer;

	const tabs = [['wanted', 'Wanted'], ['settled', 'Settled'], ['struck', 'Struck off']];
	const rupees = (n) => '₹' + Number(n || 0).toLocaleString('en-IN');
	$: shown = $hitlist.filter((h) => h.status === show || linger.includes(h.id));
	$: counts = Object.fromEntries(tabs.map(([k]) => [k, $hitlist.filter((h) => h.status === k).length]));

	async function add() {
		if (!form.name.trim()) return (error = 'Every file needs a name.');
		const id = Date.now();
		hitlist.update((l) => [{ ...form, name: form.name.trim(), bounty: Math.max(0, Math.round(Number(form.bounty))) || 0, id, status: 'wanted' }, ...l]);
		filed = `Filed. ${form.name.trim()} is on the list.`;
		form = blank();
		error = '';
		show = 'wanted';
		await tick();
		document.getElementById(`p${id}`)?.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
	}
	const setStatus = (id, status) => hitlist.update((l) => l.map((h) => (h.id === id ? { ...h, status } : h)));

	// Change status but leave the poster up for a moment so the change is visible before it moves tabs.
	function move(id, status) {
		setStatus(id, status);
		linger = [...linger, id];
		setTimeout(() => (linger = linger.filter((x) => x !== id)), reduce ? 0 : 900);
	}

	function strike(h) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setStatus(h.id, 'struck');
		striking = h.id;
		setTimeout(() => {
			setStatus(h.id, 'struck');
			striking = null;
		}, 1900);
	}

	// Two-step delete instead of a browser pop-up: first click arms it, second click deletes.
	function del(h) {
		clearTimeout(armTimer);
		if (arming !== h.id) {
			arming = h.id;
			armTimer = setTimeout(() => (arming = null), 3000);
			return;
		}
		arming = null;
		hitlist.update((l) => l.filter((x) => x.id !== h.id));
	}
</script>

<svelte:head><title>Hit list · BabaGang</title></svelte:head>

<div class="bar">
	<h1>Hit list</h1>
	<div class="tabs" role="group" aria-label="Filter hit list">
		{#each tabs as [key, label]}
			<button aria-pressed={show === key} on:click={() => (show = key)}>{label} <span>{counts[key]}</span></button>
		{/each}
	</div>
</div>

<div class="layout">
	<details class="panel add" bind:open>
	<summary><h2>Add a name</h2></summary>
	<form on:submit|preventDefault={add} novalidate>
		<label>Name <input bind:value={form.name} on:input={() => (error = '')} aria-invalid={!!error} aria-describedby="hl-err" placeholder="Who crossed us?" /></label>
		<label>Alias <input bind:value={form.alias} placeholder="Also known as…" /></label>
		<label>What they did <textarea rows="3" bind:value={form.offence} placeholder="Commented badly on Baba’s post…"></textarea></label>
		<div class="two">
			<label>Last seen <input bind:value={form.seen} placeholder="Area in Delhi" /></label>
			<label>Bounty (₹) <input type="number" min="0" step="1000" inputmode="numeric" bind:value={form.bounty} placeholder="50000" /></label>
		</div>
		<div class="two">
			<label>Danger
				<select bind:value={form.danger}>{#each dangers as d}<option>{d}</option>{/each}</select>
			</label>
			<label>Assigned to
				<select bind:value={form.assigned}>{#each crew as c}<option>{c.name}</option>{/each}</select>
			</label>
		</div>
		<p class="err" id="hl-err" role="alert">{error}</p>
		<button class="btn" type="submit">Put them on the list</button>
		<p class="note" role="status">{filed || 'Kept on this device only. Bali won’t see your list.'}</p>
	</form>
	</details>

	<div class="posters">
		{#each shown as h (h.id)}
			<article id="p{h.id}" class="poster {h.status}" class:striking={striking === h.id} animate:flip={{ duration: reduce ? 0 : 400 }}>
				<header>Wanted</header>
				<h3>{h.name}</h3>
				{#if h.alias}<p class="alias">“{h.alias}”</p>{/if}
				{#if h.offence}<p class="offence">{h.offence}</p>{/if}
				<dl>
					<div><dt>Last seen</dt><dd>{h.seen || 'Unknown'}</dd></div>
					<div><dt>Danger</dt><dd>{h.danger}</dd></div>
					<div><dt>On it</dt><dd>{h.assigned}</dd></div>
				</dl>
				<p class="bounty">{rupees(h.bounty)} <small>bounty</small></p>
				<div class="actions">
					{#if h.status === 'struck'}
						<button on:click={() => move(h.id, 'wanted')}>Bring back</button>
						<button class="strike" class:armed={arming === h.id} on:click={() => del(h)}>{arming === h.id ? 'Sure? Delete' : 'Delete'}</button>
					{:else}
						<button disabled={striking === h.id} on:click={() => move(h.id, h.status === 'settled' ? 'wanted' : 'settled')}>{h.status === 'settled' ? 'Back on the list' : 'Mark settled'}</button>
						<button class="strike" disabled={striking === h.id} on:click={() => strike(h)}>Strike off</button>
					{/if}
				</div>
				{#if h.status === 'settled'}<span class="stamp">Settled</span>{/if}
				{#if h.status === 'struck' || striking === h.id}
					<svg class="slash" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
						<path d="M5 7 L95 92" /><path class="thin" d="M8 4 L96 87" />
					</svg>
				{/if}
				{#if striking === h.id}
					<div class="gesture" role="status" aria-label="{h.name} struck off">
						<svg viewBox="0 0 120 140" aria-hidden="true">
							<path class="ink" d="M12 140 C12 106 36 92 60 92 C84 92 108 106 108 140Z" />
							<path class="shirt" d="M51 92 L60 114 L69 92Z" />
							<path class="tie" d="M58 99 H62 L64 122 L60 128 L56 122Z" />
							<rect class="ink" x="51" y="68" width="18" height="27" rx="5" />
							<ellipse class="ink" cx="60" cy="52" rx="21" ry="23" />
							<path class="ink" d="M38 38 C38 11 82 11 82 38Z" />
							<rect class="band" x="38" y="30" width="44" height="6" />
							<ellipse class="ink" cx="60" cy="38" rx="37" ry="6.5" />
							<path class="cut" d="M71 83 L49 83" pathLength="1" />
							<g class="hand">
								<path class="arm-edge" d="M116 150 L86 88" /><path class="arm" d="M116 150 L86 88" />
								<rect class="ink edge" x="74" y="76" width="20" height="16" rx="5" />
								<rect class="ink edge" x="61" y="79" width="15" height="6" rx="3" />
							</g>
						</svg>
					</div>
				{/if}
			</article>
		{:else}
			<p class="empty">{show === 'settled' ? 'Nothing settled yet. Bali is on it.' : show === 'struck' ? 'Nobody struck off yet. Give it time.' : 'The list is clean. For now.'}</p>
		{/each}
	</div>
</div>

<style>
	.layout { display: grid; grid-template-columns: minmax(280px, 360px) minmax(0, 1fr); gap: 20px; align-items: start; }
	.add { position: sticky; top: 20px; }
	.add summary { list-style: none; cursor: pointer; }
	.add summary::-webkit-details-marker { display: none; }
	.add summary h2 { margin-bottom: 0; }
	.add summary h2::after { content: '+'; font-family: var(--ui); font-weight: 400; color: var(--blood); }
	.add[open] summary h2::after { content: '–'; }
	.add form { display: grid; gap: 14px; margin-top: 14px; }
	label { display: grid; gap: 4px; font-size: 0.76rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-soft); }
	input, textarea, select { font: inherit; font-family: var(--typed); font-size: 1rem; letter-spacing: 0; text-transform: none; color: var(--ink); background: rgba(255, 255, 255, 0.35); border: 0; border-bottom: 1.5px solid var(--ink); border-radius: 0; padding: 7px 6px; width: 100%; min-width: 0; caret-color: var(--blood); }
	textarea { resize: vertical; }
	input:focus, textarea:focus, select:focus { border-bottom-color: var(--blood); background: rgba(155, 27, 31, 0.06); }
	::placeholder { color: #6b5e56; }
	.two { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
	.err { font-family: var(--typed); color: var(--blood); min-height: 1.4em; margin: -4px 0 -6px; }
	.add .btn { background: var(--oxblood); border-color: var(--oxblood); color: var(--bone); }
	.add .btn:hover { background: var(--oxblood-ink); }
	.note { font-family: var(--typed); font-size: 0.85rem; color: var(--ink-soft); margin-top: -4px; }

	.posters { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 20px; }
	.poster { position: relative; background: var(--paper), #f1e6c8; color: var(--ink); padding: 18px 20px 16px; text-align: center; box-shadow: 0 18px 36px -16px rgba(0, 0, 0, 0.7); display: flex; flex-direction: column; animation: pin 0.5s cubic-bezier(0.16, 1, 0.3, 1) both; }
	.poster:nth-child(3n + 1) { rotate: -0.8deg; }
	.poster:nth-child(3n + 2) { rotate: 0.6deg; }
	.poster header { font-family: var(--display); font-weight: 900; font-size: 2.4rem; letter-spacing: 0.08em; line-height: 1; border-bottom: 3px double var(--ink); padding-bottom: 8px; margin-bottom: 12px; }
	h3 { font-family: var(--display); font-weight: 900; font-size: 1.6rem; line-height: 1.05; overflow-wrap: anywhere; }
	.alias { font-family: var(--display); font-style: italic; color: var(--ink-soft); margin-top: 2px; overflow-wrap: anywhere; }
	.offence { font-family: var(--typed); font-size: 0.95rem; line-height: 1.5; margin-top: 10px; overflow-wrap: anywhere; }
	dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin-top: 14px; padding: 10px 0; border-block: var(--rule); text-align: left; }
	dt { font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-soft); }
	dd { font-family: var(--typed); font-size: 0.85rem; font-weight: 700; overflow-wrap: anywhere; }
	.bounty { font-family: var(--display); font-weight: 900; font-size: 1.9rem; color: var(--blood); margin: 10px 0 12px; font-variant-numeric: tabular-nums; }
	.bounty small { font-family: var(--ui); font-weight: 600; font-size: 0.75rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--ink-soft); }
	.actions { display: flex; gap: 8px; margin-top: auto; position: relative; z-index: 2; }
	.actions button { flex: 1; background: none; border: 1px solid var(--ink); color: var(--ink); padding: 8px 6px; font-size: 0.75rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; }
	.actions .strike { flex: 0 0 auto; border-color: transparent; color: var(--blood); }
	.actions .strike.armed { background: var(--blood); color: var(--bone); }
	@media (hover: hover) {
		.actions button:hover { background: var(--ink); color: var(--bone); }
		.actions .strike:hover { background: var(--blood); color: var(--bone); }
	}
	.actions button:disabled { opacity: 0.4; pointer-events: none; }
	.settled > :not(.stamp):not(.actions) { opacity: 0.72; }
	.struck > :not(.slash):not(.actions) { opacity: 0.6; filter: grayscale(1); }

	/* red diagonal strike across the poster */
	.slash { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 3; overflow: visible; }
	.slash path { fill: none; stroke: #c0161d; stroke-width: 9; stroke-linecap: round; vector-effect: non-scaling-stroke; opacity: 0.88; }
	.slash .thin { stroke-width: 3; opacity: 0.7; }
	.striking .slash { animation: slash 0.35s 1.15s cubic-bezier(0.7, 0, 0.3, 1) both; }

	/* the thumb-across-the-neck gesture */
	.gesture { position: absolute; inset: 0; z-index: 2; display: grid; place-items: center; background: rgba(241, 230, 200, 0.9); animation: veil 0.2s ease-out both; }
	.gesture svg { width: min(150px, 60%); overflow: visible; }
	.gesture .ink { fill: var(--ink); }
	.gesture .edge { stroke: #f1e6c8; stroke-width: 2; }
	.gesture .shirt { fill: #f1e6c8; }
	.gesture .tie, .gesture .band { fill: var(--blood); }
	.gesture .arm-edge, .gesture .arm { fill: none; stroke-linecap: round; }
	.gesture .arm-edge { stroke: #f1e6c8; stroke-width: 17; }
	.gesture .arm { stroke: var(--ink); stroke-width: 13; }
	.gesture .hand { animation: swipe 0.6s 0.3s cubic-bezier(0.65, 0, 0.35, 1) both; }
	.gesture .cut { fill: none; stroke: var(--blood); stroke-width: 2.5; stroke-linecap: round; stroke-dasharray: 1; stroke-dashoffset: 1; animation: cut 0.6s 0.3s cubic-bezier(0.65, 0, 0.35, 1) forwards; }
	.striking { animation: shudder 0.25s 1.15s ease-out; }
	.poster .stamp { position: absolute; top: 42%; left: 50%; translate: -50% -50%; rotate: -16deg; color: var(--blood); font-size: 1.7rem; background: rgba(241, 230, 200, 0.6); animation: slam 0.35s cubic-bezier(0.2, 0.9, 0.3, 1) both; }
	.empty { font-family: var(--typed); color: var(--bone-dim); padding: 24px 0; }

	@keyframes pin { from { opacity: 0; transform: translateY(14px); } }
	@keyframes slam { from { opacity: 0; scale: 1.8; } }
	@keyframes slash { from { clip-path: inset(0 100% 100% 0); } to { clip-path: inset(0 0 0 0); } }
	@keyframes veil { from { opacity: 0; } }
	@keyframes swipe { from { transform: translateX(20px); } to { transform: translateX(-24px); } }
	@keyframes cut { to { stroke-dashoffset: 0; } }
	@keyframes shudder { 30% { translate: -4px 2px; } 60% { translate: 3px -2px; } }

	@media (max-width: 900px) {
		.layout { grid-template-columns: 1fr; }
		.add { position: static; }
	}
</style>
