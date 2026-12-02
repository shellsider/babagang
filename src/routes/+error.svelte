<script>
	import { page } from '$app/stores';
</script>

<svelte:head><title>{$page.status} · BabaGang</title></svelte:head>

<main>
	<article>
		<span class="stamp">File {$page.status === 404 ? 'missing' : 'damaged'}</span>
		<h1>{$page.status === 404 ? 'No file by that name.' : 'Something broke.'}</h1>
		<p>{$page.status === 404 ? 'Either it never existed, or Silent Killer wiped it.' : 'Silent Killer is looking into it. Try again in a bit.'}</p>
		<a class="btn" href="/">Back to the files</a>
	</article>
</main>

<style>
	main { min-height: 100svh; display: grid; place-items: center; padding: 40px 16px; background: radial-gradient(ellipse at 50% 35%, #5b1216 0%, var(--oxblood-deep) 65%); }
	article { position: relative; width: min(520px, 100%); background: var(--paper), var(--bone); color: var(--ink); padding: 44px 36px 36px; }
	.stamp { position: absolute; top: -16px; right: 12px; transform: rotate(6deg); color: var(--blood); background: var(--bone); }
	h1 { font-family: var(--display); font-weight: 900; font-size: clamp(2rem, 6vw, 2.8rem); line-height: 1; margin-bottom: 0.4em; }
	p { font-family: var(--typed); font-size: 1.05rem; line-height: 1.6; margin-bottom: 28px; }
	.btn { background: var(--oxblood); border-color: var(--oxblood); color: var(--bone); }
	.btn:hover { background: var(--oxblood-ink); color: var(--bone); }
</style>
