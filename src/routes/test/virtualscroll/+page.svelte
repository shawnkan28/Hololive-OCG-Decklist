<!-- TESTING OUT HOW TO DO VIRTUAL SCROLLING -->
<!-- <script lang="ts">
	

	// const items = Array.from({ length: 3000 }, (_, i) => `Item ${i + 1}`);

	// const ITEM_HEIGHT = 40;
	// const VIEW_HEIGHT = 400;

	let scrollTop = $state(0);

	// // In SQL TABLE, first means the start_index or the start_number or OFFSET and count represents the max records to show or the LIMIT
	// const first = $derived(Math.floor(scrollTop / ITEM_HEIGHT));
	// const count = Math.ceil(VIEW_HEIGHT / ITEM_HEIGHT) + 1;
	// const visible = $derived(items.slice(first, first + count));
</script> -->

<!-- <div
	class="viewport"
	style="height: {VIEW_HEIGHT}px"
	onscroll={(e) => (scrollTop = e.currentTarget.scrollTop)}
>
	<div style="height: {items.length * ITEM_HEIGHT}px; position: realtive;">
		<div style="transform: translateY({first * ITEM_HEIGHT}px)">
			{#each visible as item (item)}
				<div class="item" style="height: {ITEM_HEIGHT}px">{item}</div>
			{/each}
		</div>
	</div>
</div>

<p>Rendering {visible.length} of {items.length} items (first = {first})</p> -->
<!-- <style>
	.viewport {
		overflow-y: auto;
		border: 1px solid #ccc;
		width: 300px;
	}
	.item {
		display: flex;
		align-items: center;
		padding: 0 1rem;
		border-bottom: 1px solid #eee;
		box-sizing: border-box;
	}
</style> -->

<script lang="ts">
	import Card from '$lib/components/Card.svelte';
	const { data } = $props();

	const card_list = $derived(data.cardList.slice())

	// const remToPx = (rem: number): number => {
	// 	return rem * parseFloat(getComputedStyle(document.documentElement).fontSize);
	// };

	// Compute Dimensions of card by comparing space left on screen
	const MIN_WIDTH = 180;
	const GAP = 12.8; // in rem

	let width = $state(0); // dynamic width by binding to clientwidth
	// Determine how many small cards fit in the width
	const cols = $derived(Math.max(1, Math.floor((width + GAP) / (MIN_WIDTH + GAP))));
	// Card width = full width - number of gaps, the space left over divided by total number of cols.
	const cardWidth = $derived((width - GAP * (cols - 1)) / cols);

	// Height
	// 141 / 197
	let height = $state(0);
	const IMAGE_RATIO = 197 / 141;
	const TEXT_HEIGHT = 48;
	const rowHeight = $derived(cardWidth * IMAGE_RATIO + TEXT_HEIGHT);

	let scrollTop = $state(0);
</script>

<div
	style="overflow-y: auto; border: 1px solid #ccc; min-height: 0; flex: 1;"
	bind:clientHeight={height}
	onscroll={(e) => (scrollTop = e.currentTarget.scrollTop)}
>
	<div
		bind:clientWidth={width}
		style="display: grid; gap: {GAP}px; grid-template-columns: repeat({cols}, 1fr);"
	>
		{#each data.cardList as card (card.printing_id)}
			<Card data={card} isOwned={false} />
		{/each}
	</div>
</div>
<span
	>Screen Width x Height: {width} x {height} / Card Height: {rowHeight} / Card Width: {cardWidth}</span
>
<span>Scroll: {scrollTop} </span>
