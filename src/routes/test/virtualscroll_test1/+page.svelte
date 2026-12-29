<script lang="ts">
	const NUM_ITEMS = 3000;
	const items = Array.from({ length: NUM_ITEMS }, (_, i) => `Item ${i}`);

	const ITEM_HEIGHT = 250;
	let height = $state(0);

	const count = $derived(Math.ceil(height / ITEM_HEIGHT) + 1);
	const NUM_COLS = 8;
	const num_rows = NUM_ITEMS / NUM_COLS;

	let item_objects = [];
	for (let i = 0; i < num_rows; i++) {
		console.log(i);
		item_objects.push({
			id: i,
			items: items.slice(i * NUM_COLS, i * NUM_COLS + NUM_COLS)
		});
	}

	const visible = $derived(item_objects.slice(0, count));
	// Scroll top represents the distance from the scroll bar top to the top of the page.
	let scrollTop = $state(0);
	// Num scrolled is the number of items that was scrolled passed.
	// scroll top represents the total height of all the items scrolled. So if we want to know the number of items that was scrolled. we need to divide by the height of the item.
	const num_scrolled = $derived(Math.floor(scrollTop / ITEM_HEIGHT));
</script>

<div
	style="overflow-y: auto; min-height: 0; flex: 1;"
	bind:clientHeight={height}
	onscroll={(e) => (scrollTop = e.currentTarget.scrollTop)}
>
	<div style="text-align: center; height: {items.length * ITEM_HEIGHT}px; margin: 12.8px;">
		<div style="transform: translateY({num_scrolled * ITEM_HEIGHT}px);">
			<!-- So the total number of visible items equals to the VIEW_HEIGHT
             thats why the scrolling will always show the same set of data -->
			{#each visible as row_data (row_data.id)}
				{@render displayRows(row_data.items)}
			{/each}
		</div>
	</div>
</div>
<span>{scrollTop} / height: {height}</span>

{#snippet displayRows(items: string[])}
	<div
		style="display: grid; grid-template-columns: repeat({NUM_COLS}, 1fr); gap: 12.8px; margin-bottom: 12.8px;"
	>
		{#each items as item (item)}
			<div style="height: {ITEM_HEIGHT}px; background-color: white;">{item}</div>
		{/each}
	</div>
{/snippet}
