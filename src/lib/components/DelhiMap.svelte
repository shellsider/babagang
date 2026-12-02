<script>
	import { onMount } from 'svelte';
	import { crew, ongoing, skHop } from '$lib/data/hq.js';

	// Delhi NCR frame: Delhi plus Gurugram, Faridabad, Noida and Ghaziabad.
	const W = 560, H = 520, LON0 = 76.82, LON1 = 77.52, LAT0 = 28.33, LAT1 = 28.9;
	const P = ([lon, lat]) => [((lon - LON0) / (LON1 - LON0)) * W, ((LAT1 - lat) / (LAT1 - LAT0)) * H];
	const line = (pts) => pts.map((p, i) => (i ? 'L' : 'M') + P(p).map((n) => n.toFixed(1)).join(' ')).join('');

	// ponytail: hand-traced NCT outline, fine for a stylised map; swap in real GeoJSON if accuracy ever matters.
	const boundary = line([[77.1,28.88],[77.17,28.87],[77.22,28.86],[77.24,28.8],[77.25,28.75],[77.3,28.72],[77.34,28.7],[77.335,28.66],[77.33,28.63],[77.345,28.6],[77.34,28.57],[77.3,28.535],[77.33,28.5],[77.32,28.46],[77.27,28.42],[77.22,28.41],[77.15,28.41],[77.1,28.45],[77.05,28.48],[76.98,28.5],[76.94,28.53],[76.86,28.55],[76.84,28.58],[76.87,28.63],[76.91,28.67],[76.95,28.72],[76.97,28.78],[77.02,28.83],[77.06,28.86],[77.1,28.88]]) + 'Z';
	const yamuna = line([[77.2,28.89],[77.215,28.83],[77.225,28.78],[77.235,28.72],[77.245,28.67],[77.25,28.63],[77.255,28.6],[77.27,28.575],[77.295,28.545],[77.31,28.51],[77.325,28.47],[77.33,28.43]]);
	// ponytail: rough outlines of the NCR cities around Delhi, enough to read as "NCR" on a stylised map.
	const ncr = [
		{ name: 'GURUGRAM', label: [76.96, 28.4], pts: [[76.92,28.45],[76.95,28.5],[77.05,28.48],[77.1,28.45],[77.15,28.41],[77.13,28.37],[77.06,28.35],[76.97,28.36],[76.92,28.4]] },
		{ name: 'FARIDABAD', label: [77.25, 28.36], pts: [[77.22,28.41],[77.27,28.42],[77.32,28.46],[77.36,28.4],[77.34,28.34],[77.27,28.34],[77.22,28.37]] },
		{ name: 'NOIDA', label: [77.39, 28.55], pts: [[77.3,28.535],[77.34,28.57],[77.345,28.6],[77.4,28.625],[77.47,28.6],[77.5,28.52],[77.45,28.46],[77.36,28.46],[77.32,28.46],[77.33,28.5]] },
		{ name: 'GHAZIABAD', label: [77.36, 28.725], pts: [[77.34,28.7],[77.335,28.66],[77.33,28.63],[77.345,28.6],[77.4,28.625],[77.47,28.6],[77.49,28.67],[77.46,28.73],[77.38,28.74]] }
	].map((c) => ({ ...c, d: line(c.pts) + 'Z', xy: P(c.label) }));
	const areas = { Narela: [77.093,28.852], Rohini: [77.115,28.735], Najafgarh: [76.98,28.61], Dwarka: [77.046,28.592], 'IGI Airport': [77.1,28.556], 'Hauz Khas': [77.206,28.549], Saket: [77.217,28.524], 'Lajpat Nagar': [77.243,28.567], 'Cyber City': [77.089,28.495] };
	const [rx, ry] = P([77.215, 28.605]);
	const [yx, yy] = P([77.205, 28.8]);

	const targets = ongoing.map((h) => ({ ...h, xy: P(h.at) }));
	const pins = crew.filter((c) => c.at).map((c) => ({ ...c, xy: P(c.at) }));
	const routes = pins.flatMap((c) =>
		targets.filter((t) => t.crew.includes(c.id)).map((t) => {
			const [x1, y1] = c.xy, [x2, y2] = t.xy;
			return `M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.min(y1, y2) - 28} ${x2} ${y2}`;
		})
	);
	const labelW = (s) => s.length * 7.2 + 16;

	$: sk = $skHop;
	$: skXY = P(sk.at);

	// On a narrow screen the SVG shrinks, so labels and pins scale back up to stay readable (~10px+).
	let stageW = W;
	$: k = Math.min(2, Math.max(1, 540 / Math.max(1, stageW - 20)));

	// Pause the animations while the map is scrolled out of view.
	let el;
	let visible = true;
	onMount(() => {
		const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
		io.observe(el);
		return () => io.disconnect();
	});
</script>

<section class="map" class:paused={!visible} bind:this={el} aria-label="Map of Delhi NCR">
	<div class="head"><strong>Delhi NCR, live</strong><span>FEED SK-07 · <span class="rec">REC</span></span></div>
	<div class="stage" bind:clientWidth={stageW}>
		<div class="sweep"></div>
		<svg viewBox="0 0 {W} {H}" role="img" aria-label="Map of Delhi NCR with crew positions and heist targets">
			<defs>
				<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.4" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
				<filter id="glowHot" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="3" result="b" /><feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
			</defs>
			{#each ncr as c}
				<path d={c.d} class="ncr" />
				<text transform="translate({c.xy[0]} {c.xy[1]}) scale({Math.min(k, 1.3)})" class="ncr-name">{c.name}</text>
			{/each}
			<path d={boundary} class="boundary" />
			<ellipse cx={rx} cy={ry} rx="62" ry="58" class="ring" />
			<ellipse cx={rx - 18} cy={ry - 8} rx="118" ry="112" class="ring" />
			<path d={yamuna} class="river" />
			<path d={yamuna} class="river-flow" />
			{#if k < 1.25}<text x={yx + 8} y={yy} class="area" font-style="italic">Yamuna</text>{/if}
			{#each Object.entries(areas) as [name, at]}
				{@const [x, y] = P(at)}
				<circle cx={x} cy={y} r="1.6" fill="#3d8f89" />
				<!-- too small to read on phones; and SK's pin already names the area he's in -->
				{#if k < 1.25 && name !== sk.area.replace('?', '')}<text x={x + 5} y={y + 12} class="area">{name}</text>{/if}
			{/each}
			{#each routes as d}<path {d} class="route" />{/each}
			{#each targets as t}
				<g class="target" transform="translate({t.xy[0]} {t.xy[1]}) scale({k})">
					<rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" />
					<text x="10" y={-8 + (t.labelDy || 0)}>{t.name}</text>
				</g>
			{/each}
			{#each [...pins, { ...sk, name: 'Silent Killer', xy: skXY, sk: true }] as p (p.name)}
				<g class="pin" class:sk={p.sk} transform="translate({p.xy[0]} {p.xy[1]}) scale({k})">
					<circle r="7" class="pulse" />
					<circle r="4.5" class="core" />
					<g transform="translate({p.labelLeft ? -labelW(p.name) - 10 : 10} {-26 + (p.labelDy || 0)})">
						<rect width={labelW(p.name)} height="18" />
						<text x="8" y="13">{p.name}</text>
					</g>
				</g>
			{/each}
		</svg>
	</div>
	<div class="legend">
		<span class="l-crew">Crew</span><span class="l-heist">Heist target</span><span class="l-route">On the move</span>
		<span>{sk.at[1].toFixed(2)}°N {sk.at[0].toFixed(2)}°E</span>
	</div>
</section>

<style>
	.map { background: var(--screen); color: #bfeee9; position: relative; overflow: hidden; border: 1px solid #12303a; display: flex; flex-direction: column; min-width: 0; }
	.head { display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: 14px 18px; border-bottom: 1px solid #10303a; font-family: var(--typed); font-size: 0.85rem; color: #7fd3cb; position: relative; z-index: 3; }
	.head strong { font-family: var(--display); font-weight: 800; font-size: 1.35rem; color: #e8fffc; }
	.rec { color: var(--hot); }
	.rec::before { content: ''; display: inline-block; width: 8px; height: 8px; border-radius: 50%; background: var(--hot); margin-right: 6px; animation: blink 1.4s steps(2, start) infinite; }
	.stage { position: relative; overflow: hidden; flex: 1; display: grid; place-items: center; padding: 10px; }
	.stage::before { content: ''; position: absolute; inset: 0; background-image: linear-gradient(rgba(52, 224, 208, 0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(52, 224, 208, 0.07) 1px, transparent 1px); background-size: 28px 28px; }
	.stage::after { content: ''; position: absolute; inset: 0; z-index: 2; pointer-events: none; background: repeating-linear-gradient(to bottom, transparent 0 2px, rgba(0, 0, 0, 0.22) 2px 3px); }
	svg { width: 100%; height: auto; max-width: 640px; position: relative; z-index: 1; overflow: visible; }
	.sweep { position: absolute; z-index: 1; width: 130%; aspect-ratio: 1; left: -15%; top: 50%; translate: 0 -50%; border-radius: 50%; background: conic-gradient(from 0deg, rgba(52, 224, 208, 0.22), rgba(52, 224, 208, 0) 22%, rgba(52, 224, 208, 0)); animation: spin 7s linear infinite; pointer-events: none; mix-blend-mode: screen; }
	.legend { display: flex; flex-wrap: wrap; gap: 8px 18px; padding: 12px 18px; border-top: 1px solid #10303a; font-family: var(--typed); font-size: 0.82rem; color: #7fd3cb; position: relative; z-index: 3; }
	.legend span::before { display: inline-block; width: 10px; height: 10px; margin-right: 6px; vertical-align: -1px; }
	.l-crew::before { content: ''; border-radius: 50%; background: var(--neon); }
	.l-heist::before { content: ''; background: var(--hot); transform: rotate(45deg) scale(0.8); }
	.l-route::before { content: ''; height: 0 !important; border-top: 2px dashed var(--hot); width: 16px !important; vertical-align: 3px !important; }

	.boundary { fill: rgba(52, 224, 208, 0.05); stroke: var(--neon); stroke-width: 1.6; stroke-linejoin: round; filter: url(#glow); stroke-dasharray: 2400; stroke-dashoffset: 2400; animation: draw 2.6s cubic-bezier(0.16, 1, 0.3, 1) 0.2s forwards; }
	.river { fill: none; stroke: #2a8cff; stroke-width: 5; stroke-linecap: round; opacity: 0.55; filter: url(#glow); }
	.river-flow { fill: none; stroke: #9fd0ff; stroke-width: 1.6; stroke-dasharray: 4 14; animation: flow 2.2s linear infinite; }
	.ncr { fill: rgba(255, 61, 127, 0.04); stroke: #7a3a63; stroke-width: 1; stroke-dasharray: 4 4; stroke-linejoin: round; }
	.ncr-name { font-family: var(--ui); font-weight: 700; font-size: 12px; letter-spacing: 0.28em; fill: #b0628f; }
	.ring { fill: none; stroke: var(--neon-dim); stroke-width: 1; stroke-dasharray: 3 5; }
	.area { font-family: var(--typed); font-size: 10.5px; fill: #5fb3ad; letter-spacing: 0.04em; }
	.route { fill: none; stroke: var(--hot); stroke-width: 1.4; stroke-dasharray: 5 6; animation: flow 1.6s linear infinite reverse; opacity: 0.85; }
	.target rect { fill: var(--hot); filter: url(#glowHot); }
	.target text, .pin text { font-family: var(--ui); font-weight: 700; font-size: 11px; letter-spacing: 0.08em; text-transform: uppercase; }
	.target text { fill: #ffc2d6; }
	.pin .core { fill: var(--neon); filter: url(#glow); }
	.pin .pulse { fill: none; stroke: var(--neon); stroke-width: 1.5; transform-box: fill-box; transform-origin: center; animation: pulse 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite; }
	.pin rect { fill: rgba(6, 11, 20, 0.88); stroke: var(--neon-dim); }
	.pin text { fill: #e8fffc; }
	.pin.sk .core { animation: glitch 3.2s steps(1) infinite; }
	.paused, .paused * { animation-play-state: paused !important; }

	@keyframes draw { to { stroke-dashoffset: 0; } }
	@keyframes flow { to { stroke-dashoffset: -36; } }
	@keyframes spin { to { rotate: 360deg; } }
	@keyframes pulse { 0% { transform: scale(0.6); opacity: 0.9; } 100% { transform: scale(3.2); opacity: 0; } }
	@keyframes blink { to { visibility: hidden; } }
	@keyframes glitch { 0%, 86%, 100% { opacity: 1; } 88% { opacity: 0.2; } 90% { opacity: 1; } 92% { opacity: 0.1; } }
	@media (prefers-reduced-motion: reduce) { .boundary { stroke-dashoffset: 0; } }
</style>
