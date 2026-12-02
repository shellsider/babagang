<svelte:head><title>Disclaimer · BabaGang</title></svelte:head>

<main>
	<a class="back" href="/#files">← Back to the files</a>
	<article>
		<h1>Disclaimer for BabaGang</h1>
		<p>
			The content on BabaGang is intended solely for entertainment and humorous purposes. All
			characters, events, and scenarios depicted are entirely fictional. Any resemblance to actual
			persons, living or deceased, or to real events is purely coincidental.
		</p>
		<p>
			All information presented is for fun and giggles; no real work or professional activities are
			being conducted or utilized. Images and media used on this site have been included with the
			consent of the individuals involved.
		</p>
		<p>
			BabaGang does not aim to offend or harm any individual or entity. The content should not be
			interpreted as factual or reliable information. By accessing and using this website, you
			acknowledge and agree to this disclaimer.
		</p>
	</article>
</main>

<style>
	main { min-height: 100svh; padding: 90px 16px 60px; display: grid; justify-items: center; align-content: start; }
	.back { position: absolute; top: 24px; left: clamp(16px, 4vw, 56px); font-size: 0.85rem; letter-spacing: 0.12em; text-transform: uppercase; text-decoration: none; opacity: 0.8; }
	article { width: min(760px, 100%); background: var(--paper), var(--bone); color: var(--ink); padding: clamp(24px, 5vw, 56px); }
	h1 { font-family: var(--display); font-weight: 900; font-size: clamp(2rem, 5vw, 3.2rem); line-height: 1; margin-bottom: 0.7em; }
	p { font-family: var(--typed); font-size: 1.05rem; line-height: 1.7; max-width: 65ch; }
	p + p { margin-top: 1.2em; }
</style>
