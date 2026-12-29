<script lang="ts">
	const items = Array.from({ length: 3000 }, (_, i) => `Item ${i}`);

	const ITEM_HEIGHT = 100;
	const VIEW_HEIGHT = 500;
	const count = VIEW_HEIGHT / ITEM_HEIGHT;
	const visible = $derived(items.slice(0, count));
	// Scroll top represents the distance from the scroll bar top to the top of the page.
	let scrollTop = $state(0);
    // Num scrolled is the number of items that was scrolled passed. 
    // scroll top represents the total height of all the items scrolled. So if we want to know the number of items that was scrolled. we need to divide by the height of the item.
    const num_scrolled = $derived(Math.floor(scrollTop / ITEM_HEIGHT));
</script>

<div
	style="overflow-y: auto; height: {VIEW_HEIGHT}px;"
	onscroll={(e) => (scrollTop = e.currentTarget.scrollTop)}
>
	<div style="text-align: center; height: {items.length * ITEM_HEIGHT}px;">
		<div style="transform: translateY({num_scrolled * ITEM_HEIGHT}px);">
			<!-- So the total number of visible items equals to the VIEW_HEIGHT
             thats why the scrolling will always show the same set of data -->
			{#each visible as item (item)}
				<div style="height: {ITEM_HEIGHT}px;">{item}</div>
			{/each}
		</div>
	</div>
</div>
<span>{scrollTop}</span>
