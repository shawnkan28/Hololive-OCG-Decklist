<!-- TESTING OUT HOW TO DO VIRTUAL SCROLLING -->
<script lang="ts">
	const items = Array.from({ length: 10000 }, (_, i) => `Item ${i + 1}`);

	const ITEM_HEIGHT = 40;
	const VIEW_HEIGHT = 400;

	let scrollTop = $state(0);

	// In SQL TABLE, first means the start_index or the start_number or OFFSET and count represents the max records to show or the LIMIT
	const first = $derived(Math.floor(scrollTop / ITEM_HEIGHT));
	const count = Math.ceil(VIEW_HEIGHT / ITEM_HEIGHT) + 1;
	const visible = $derived(items.slice(first, first + count));
</script>

<div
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

<p>Rendering {visible.length} of {items.length} items (first = {first})</p>

<style>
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
</style>