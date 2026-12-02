<script>
	import { onMount } from 'svelte';
	import { members } from '$lib/data/gang.js';
	import { isLoggedIn } from '$lib/auth.js';

	let inside = false; // already logged in? then the door leads back to HQ
	onMount(() => (inside = isLoggedIn()));

	const rules = [
		'Never comment badly on Baba’s Instagram.',
		'What happens in East Delhi stays with Bali.',
		'If Silent Killer says the scanner is quiet, it’s quiet.',
		'Biryani is shared equally. Raita is not.',
		'The reward is ₹3 lakh. Baba thinks it should be more.'
	];
</script>

<svelte:head><title>BabaGang</title></svelte:head>

<header class="topnav">
	<a class="wordmark" href="/">BabaGang</a>
	<nav>
		<a href="#files">The files</a>
		<a href="/disclaimer">Disclaimer</a>
		<a class="door" href={inside ? '/hq' : '/login'}>{inside ? 'Back to HQ' : 'Members’ door'}</a>
	</nav>
</header>

<main>
<section class="hero">
	<div class="lineup">
		{#each members as m, i (m.id)}
			<figure aria-hidden="true" style:--r="{[-6, 3, -3][i]}deg" style:--i={i}>
				<img src={m.image} alt="" style:object-position={m.imagePosition} />
				<figcaption>{m.alias}</figcaption>
			</figure>
		{/each}
		<div class="reward stamp">Reward<b>₹3 lakh</b>for any information</div>
	</div>
	<h1>BABA<br />GANG</h1>
	<div class="hero-line">
		<p>Most wanted in Delhi. Three of them. Still at large.</p>
		<a class="btn solid" href="#files">Open the files</a>
	</div>
</section>

<section class="files" id="files">
	<h2>The Baba Gang, <em>on file.</em></h2>

	{#each members as m, i (m.id)}
		<article class="sheet">
			<figure class="print">
				<svg class="clip" viewBox="0 0 24 64" aria-hidden="true">
					<path d="M7 16v32a5 5 0 0 0 10 0V12a8 8 0 0 0-16 0v36a11 11 0 0 0 22 0V18" fill="none" stroke="#7c8288" stroke-width="2.2" stroke-linecap="round" />
				</svg>
				<img src={m.image} alt="{m.role}, evidence photo" style:object-position={m.imagePosition} />
				<span class="tag">Exhibit {'ABC'[i]}</span>
				<figcaption><span>Subject: {m.alias}</span><span>{m.turf}</span></figcaption>
			</figure>
			<div>
				<h3>{m.role}</h3>
				<p class="bio">{m.bio}</p>
				<dl class="fields">
					<div><dt>Alias</dt><dd>{m.alias}</dd></div>
					<div><dt>Turf</dt><dd>{m.turf}</dd></div>
					<div><dt>Status</dt><dd>{m.status}</dd></div>
				</dl>
			</div>
			<span class="stamp">{m.stamp}</span>
		</article>
	{/each}
</section>

<section class="rules" aria-labelledby="rules-h">
	<h2 id="rules-h">House rules</h2>
	<ol>
		{#each rules as r}<li>{r}</li>{/each}
	</ol>
	<p class="sign">— Baba</p>
</section>
</main>

<footer class="foot">
	Everything here is fiction, for fun and giggles. <a href="/disclaimer">Read the disclaimer</a>.
</footer>

<style>
	.topnav { position: absolute; inset: 0 0 auto 0; z-index: 5; display: flex; align-items: center; justify-content: space-between; padding: 22px clamp(16px, 4vw, 56px); }
	.topnav nav { display: flex; gap: clamp(14px, 3vw, 36px); align-items: center; font-size: 0.9rem; letter-spacing: 0.12em; text-transform: uppercase; }
	.topnav nav a { text-decoration: none; opacity: 0.82; }
	.topnav nav a:hover { opacity: 1; text-decoration: underline; }
	.topnav nav .door { border: 1px solid var(--brass); padding: 0.5em 1em; opacity: 1; }

	.hero { position: relative; min-height: 100svh; overflow: hidden; background: radial-gradient(ellipse at 78% 28%, #6a1418 0%, var(--oxblood) 42%, var(--oxblood-deep) 100%); display: grid; align-content: end; padding: 0 clamp(16px, 4vw, 56px) clamp(40px, 7vh, 84px); isolation: isolate; }
	/* the three of them, pinned up like a police line-up */
	.lineup { --w: clamp(104px, 15vw, 230px); position: absolute; top: clamp(88px, 13vh, 140px); right: clamp(16px, 5vw, 80px); display: flex; }
	.lineup figure { position: relative; width: var(--w); background: #f7f2e6; padding: 8px 8px 30px; box-shadow: 0 20px 40px -14px rgba(0, 0, 0, 0.85); rotate: var(--r); animation: drop 0.7s calc(0.25s + var(--i) * 0.12s) cubic-bezier(0.16, 1, 0.3, 1) both; }
	.lineup figure + figure { margin-left: calc(var(--w) * -0.18); }
	.lineup figure:nth-child(2) { margin-top: 18px; z-index: 1; }
	.lineup img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; filter: grayscale(1) sepia(0.28) contrast(1.12); }
	.lineup figcaption { position: absolute; inset: auto 8px 6px; font-family: var(--typed); font-size: clamp(0.62rem, 0.9vw, 0.85rem); color: var(--ink-soft); text-align: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
	.hero::before { content: ''; position: absolute; inset: 0; z-index: -1; background: linear-gradient(to bottom, rgba(42, 7, 9, 0.75) 0%, rgba(42, 7, 9, 0) 30%, rgba(42, 7, 9, 0.2) 55%, var(--oxblood-deep) 100%), var(--noise); }
	h1 { position: relative; z-index: 2; font-family: var(--display); font-weight: 900; font-size: clamp(3.4rem, 15.5vw, 15rem); line-height: 0.82; letter-spacing: -0.02em; margin-left: -0.04em; animation: rise 1.2s cubic-bezier(0.16, 1, 0.3, 1) both; }
	.hero-line { display: flex; flex-wrap: wrap; gap: 20px 40px; align-items: center; justify-content: space-between; margin-top: clamp(18px, 3vh, 32px); padding-top: 20px; border-top: 1px solid rgba(236, 227, 207, 0.3); }
	.hero-line p { font-family: var(--display); font-style: italic; font-size: clamp(1.25rem, 2.4vw, 1.9rem); font-weight: 500; }
	.reward { position: absolute; z-index: 2; right: 0; bottom: calc(-6.4em + 24px); background: rgba(24, 4, 5, 0.94); padding: 0.7em 1.1em; transform: rotate(-7deg); color: var(--brass-bright); font-size: clamp(0.72rem, 1.1vw, 1rem); text-align: center; -webkit-mask-image: none; mask-image: none; animation: thud 0.5s 0.9s cubic-bezier(0.3, 1.6, 0.5, 1) both; }
	.reward b { display: block; font-family: var(--display); font-size: 2.3em; letter-spacing: 0; line-height: 1; margin: 0.1em 0; }

	.files { padding: clamp(72px, 12vh, 140px) clamp(16px, 4vw, 56px) 40px; max-width: 1280px; margin: 0 auto; }
	.files > h2 { font-family: var(--display); font-weight: 800; font-size: clamp(2.4rem, 6vw, 4.8rem); line-height: 1; margin-bottom: clamp(36px, 6vh, 64px); }
	.files > h2 em { font-weight: 500; color: var(--brass-bright); }
	.sheet { position: relative; display: grid; grid-template-columns: minmax(0, 5fr) minmax(0, 7fr); gap: clamp(24px, 4vw, 56px); align-items: start; background: var(--paper), var(--bone); color: var(--ink); padding: clamp(22px, 4vw, 52px); margin-bottom: clamp(40px, 7vh, 80px); box-shadow: 0 30px 60px -20px rgba(0, 0, 0, 0.6), 0 2px 6px rgba(0, 0, 0, 0.35); }
	.sheet:nth-of-type(even) { grid-template-columns: minmax(0, 7fr) minmax(0, 5fr); }
	.sheet:nth-of-type(even) .print { order: 2; transform: rotate(2.2deg); }
	.print { position: relative; background: #f7f2e6; padding: 12px 12px 44px; box-shadow: 0 14px 28px -10px rgba(40, 10, 10, 0.45); transform: rotate(-2.2deg); }
	.print img { display: block; width: 100%; aspect-ratio: 4 / 5; object-fit: cover; filter: grayscale(1) sepia(0.28) contrast(1.12) brightness(0.96); }
	.print figcaption { position: absolute; left: 14px; right: 14px; bottom: 12px; font-family: var(--typed); font-size: 0.85rem; color: var(--ink-soft); display: flex; justify-content: space-between; gap: 12px; }
	.clip { position: absolute; top: -26px; left: 28px; width: 22px; height: 64px; }
	.tag { position: absolute; right: -14px; top: 30px; background: var(--brass); color: var(--oxblood-ink); font-weight: 700; font-size: 0.78rem; letter-spacing: 0.14em; text-transform: uppercase; padding: 0.4em 0.8em 0.4em 1.2em; clip-path: polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%); }
	h3 { font-family: var(--display); font-weight: 900; font-size: clamp(2.2rem, 4.8vw, 4rem); line-height: 0.95; margin-bottom: 0.4em; }
	.bio { font-family: var(--typed); font-size: clamp(1rem, 1.25vw, 1.12rem); line-height: 1.65; max-width: 62ch; white-space: pre-line; }
	.fields { display: grid; grid-template-columns: repeat(3, auto); justify-content: start; gap: 6px 36px; margin-top: 28px; padding-top: 16px; border-top: var(--rule); }
	.fields dt { font-size: 0.82rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--ink-soft); }
	.fields dd { font-family: var(--typed); font-weight: 700; }
	.sheet > .stamp { position: absolute; z-index: 2; right: clamp(18px, 4vw, 48px); bottom: clamp(18px, 3vw, 40px); color: var(--blood); transform: rotate(-9deg); font-size: clamp(0.9rem, 1.6vw, 1.25rem); }
	.rules { max-width: 1280px; margin: 0 auto; padding: clamp(40px, 8vh, 96px) clamp(16px, 4vw, 56px); }
	.rules h2 { font-family: var(--display); font-weight: 800; font-size: clamp(2.4rem, 6vw, 4.8rem); line-height: 1; margin-bottom: 0.5em; }
	.rules ol { list-style: none; padding: 0; counter-reset: rule; border-top: 1px solid rgba(236, 227, 207, 0.3); }
	.rules li { counter-increment: rule; display: grid; grid-template-columns: clamp(56px, 9vw, 120px) 1fr; align-items: baseline; padding: clamp(14px, 2.4vh, 24px) 0; border-bottom: 1px solid rgba(236, 227, 207, 0.3); font-family: var(--display); font-style: italic; font-weight: 500; font-size: clamp(1.25rem, 2.6vw, 2.1rem); line-height: 1.2; }
	.rules li::before { content: counter(rule, upper-roman) '.'; font-style: normal; font-weight: 900; color: var(--brass-bright); font-size: 0.85em; }
	.sign { font-family: var(--display); font-style: italic; font-size: 1.6rem; text-align: right; margin-top: 18px; color: var(--bone-dim); }
	.foot { padding: 40px clamp(16px, 4vw, 56px) 60px; text-align: center; font-size: 0.9rem; color: var(--bone-dim); }

	@keyframes rise { from { opacity: 0; transform: translateY(0.12em); filter: blur(6px); } }
	@keyframes drop { from { opacity: 0; transform: translateY(-28px); } }
	@keyframes thud { from { opacity: 0; transform: rotate(-7deg) scale(1.6); } }

	@media (max-width: 900px) {
		.sheet, .sheet:nth-of-type(even) { grid-template-columns: 1fr; }
		.sheet:nth-of-type(even) .print { order: 0; }
		.print { max-width: 380px; }
		.sheet > .stamp { position: static; justify-self: start; margin-top: 4px; }
		.fields { grid-template-columns: repeat(2, auto); }
	}
	@media (max-width: 640px) {
		.topnav nav a:not(.door) { display: none; }
		.hero-line { flex-direction: column; align-items: flex-start; }
		.lineup { --w: min(34vw, 130px); top: 96px; }
		.reward { bottom: calc(-6.4em - 6px); }
	}
</style>
