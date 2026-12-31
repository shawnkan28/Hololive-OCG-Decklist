<script lang="ts">
	const NUM_ITEMS = 3000;
	const items = Array.from({ length: NUM_ITEMS }, (_, i) => `Item ${i}`);

	const MIN_WIDTH = 140;
	const GAP = 12.8;
	const CARD_RATIO = 250 / 140;

	const ITEM_HEIGHT = Math.floor(MIN_WIDTH * CARD_RATIO);
	let height = $state(0);
	let width = $state(0);
	// Scroll top represents the distance from the scroll bar top to the top of the page.
	let scrollTop = $state(0);

	// Num scrolled is the number of items that was scrolled passed.
	// scroll top represents the total height of all the items scrolled. So if we want to know the number of items that was scrolled. we need to divide by the height of the item.
	const num_scrolled = $derived(Math.floor(scrollTop / ITEM_HEIGHT));
	const count = $derived(Math.ceil(height / ITEM_HEIGHT) + 1);
	const NUM_COLS = $derived(Math.max(1, Math.floor((width + GAP) / (MIN_WIDTH + GAP))));
	const num_rows = $derived(NUM_ITEMS / NUM_COLS);
	const item_objects = $derived(
		Array.from({ length: num_rows }, (_, i) => ({
			id: i,
			items: items.slice(i * NUM_COLS, (i + 1) * NUM_COLS)
		}))
	);

	const visible = $derived(item_objects.slice(num_scrolled, num_scrolled + count));
</script>

<span>{scrollTop} / height: {height} / cols: {NUM_COLS}</span>
<div
	style="overflow-y: auto; min-height: 0; flex: 1;"
	bind:clientHeight={height}
	bind:clientWidth={width}
	onscroll={(e) => (scrollTop = e.currentTarget.scrollTop)}
>
	<div style="text-align: center; height: {item_objects.length * ITEM_HEIGHT}px; margin: {GAP}px;">
		<div style="transform: translateY({num_scrolled * ITEM_HEIGHT}px);">
			<!-- So the total number of visible items equals to the VIEW_HEIGHT
             thats why the scrolling will always show the same set of data -->
			{#each visible as row_data (row_data.id)}
				{@render displayRows(row_data.items)}
			{/each}
		</div>
	</div>
</div>

{#snippet displayRows(items: string[])}
	<div
		style="display: grid; grid-template-columns: repeat({NUM_COLS}, 1fr); gap: {GAP}px; margin-bottom: {GAP}px;"
	>
		{#each items as item (item)}
			<div style="height: {ITEM_HEIGHT}px; background-color: white;">{item}</div>
		{/each}
	</div>
{/snippet}
