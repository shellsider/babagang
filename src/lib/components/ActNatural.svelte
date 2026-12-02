<script>
	// The panic screen: a deliberately boring spreadsheet to flash at anyone looking over your shoulder.
	import { createEventDispatcher, onMount } from 'svelte';
	const dispatch = createEventDispatcher();
	let dialog;
	const month = new Date().toLocaleString('en-GB', { month: 'short', year: 'numeric' });

	// Native modal dialog: traps focus and makes the page behind inert. Focus goes back where it was on close.
	onMount(() => {
		const before = document.activeElement;
		dialog.showModal();
		return () => {
			dialog.close(); // leave modal first, or the page is still inert and focus can't go back
			before?.focus?.();
		};
	});

	const rows = [
		['Milk (2L × 30)', 'Groceries', 4080, 'Paid'],
		['Electricity bill', 'Utilities', 2315, 'Paid'],
		['Wi-Fi', 'Utilities', 999, 'Paid'],
		['Gym membership', 'Health', 1500, 'Pending'],
		['Atta, dal, rice', 'Groceries', 3240, 'Paid'],
		['Metro card recharge', 'Travel', 500, 'Paid'],
		['Biryani (team dinner)', 'Food', 1850, 'Paid'],
		['Phone EMI', 'EMI', 2499, 'Pending'],
		['Car wash', 'Misc', 300, 'Paid']
	];
	const total = rows.reduce((s, r) => s + r[2], 0);
	const inr = (n) => n.toLocaleString('en-IN');
</script>

<!-- Esc is handled by the HQ layout, so the dialog's own cancel is blocked -->
<dialog class="sheet" bind:this={dialog} aria-label="Household budget" on:cancel|preventDefault>
	<div class="title">
		<span class="doc">▦</span>
		<div>
			<strong>Household budget – {month}</strong>
			<small>File · Edit · View · Insert · Format · Data · Help</small>
		</div>
		<button on:click={() => dispatch('back')}>Close</button>
	</div>
	<div class="formula"><span>fx</span>=SUM(C2:C10)</div>
	<table>
		<thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead>
		<tbody>
			<tr class="head"><td>1</td><td>Item</td><td>Category</td><td>Amount (₹)</td><td>Status</td></tr>
			{#each rows as r, i}
				<tr><td>{i + 2}</td><td>{r[0]}</td><td>{r[1]}</td><td class="n">{inr(r[2])}</td><td>{r[3]}</td></tr>
			{/each}
			<tr class="head"><td>{rows.length + 2}</td><td>Total</td><td></td><td class="n">{inr(total)}</td><td></td></tr>
			{#each Array(8) as _, i}<tr><td>{rows.length + 3 + i}</td><td></td><td></td><td></td><td></td></tr>{/each}
		</tbody>
	</table>
</dialog>

<style>
	/* Intentionally plain system UI: this screen must not look like the site. */
	/* No flash on open: a straight cut to white sells the fake better (and avoids a strobe). */
	.sheet { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; z-index: 100; background: #fff; color: #202124; font: 13px/1.4 -apple-system, 'Segoe UI', Roboto, Arial, sans-serif; overflow: auto; }
	.title { display: flex; align-items: center; gap: 12px; padding: 10px 16px; border-bottom: 1px solid #e0e0e0; }
	.doc { color: #188038; font-size: 26px; line-height: 1; }
	.title div { flex: 1; min-width: 0; }
	strong { display: block; font-size: 17px; font-weight: 400; }
	small { color: #5f6368; }
	button { font: inherit; background: #fff; border: 1px solid #dadce0; border-radius: 4px; padding: 6px 14px; color: #3c4043; }
	button:hover { background: #f1f3f4; }
	.formula { padding: 6px 16px; border-bottom: 1px solid #e0e0e0; color: #5f6368; }
	.formula span { font-style: italic; margin-right: 12px; color: #9aa0a6; }
	table { border-collapse: collapse; min-width: 640px; width: 100%; }
	th, td { border: 1px solid #e2e3e3; padding: 4px 8px; white-space: nowrap; height: 24px; }
	th, td:first-child { background: #f8f9fa; color: #5f6368; font-weight: 400; text-align: center; width: 46px; }
	.head td:not(:first-child) { font-weight: 600; }
	.n { text-align: right; font-variant-numeric: tabular-nums; }
</style>
