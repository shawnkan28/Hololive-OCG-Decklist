<script lang="ts">
	import Card from '$lib/components/Card.svelte';
	import type { DisplayCard } from '$lib/types';

	// ITEM card dimensions
	const MIN_WIDTH = 140;
	const GAP = 12.8; //about .8rem;
	const CARD_RATIO = 25 / 14;
	const ITEM_HEIGHT = Math.floor(MIN_WIDTH * CARD_RATIO);

	let { cards, clickCard }: { cards: DisplayCard[]; clickCard?: (id: number) => void } = $props();

	let screen_height = $state(0);
	let screen_width = $state(0);
	let scroll_top = $state(0); // Scroll top represents the distance from the scroll bar top to the top of the page.

	const row_stride = ITEM_HEIGHT + GAP;
	const num_cols = $derived(Math.max(1, Math.floor((screen_width + GAP) / (MIN_WIDTH + GAP))));
	const num_rows = $derived(Math.ceil(screen_height / row_stride) + 1);
	const num_scrolled = $derived(Math.floor(scroll_top / row_stride));

	// Split Cards into rows
	const items = $derived(
		Array.from({ length: Math.ceil(cards.length / num_cols) }, (_, i) => ({
			id: i,
			item_list: cards.slice(i * num_cols, i * num_cols + num_cols)
		}))
	);

	const visible = $derived(items.slice(num_scrolled, num_scrolled + num_rows));
</script>

<div
	class="scroll-section"
	bind:clientHeight={screen_height}
	bind:clientWidth={screen_width}
	onscroll={(e) => (scroll_top = e.currentTarget.scrollTop)}
>
	<div style="height: {Math.floor(items.length * row_stride)}px;">
		<div style="transform: translateY({num_scrolled * row_stride}px);">
			{#if screen_width > 0}
				{#each visible as item_section (item_section.id)}
					{@render row_items(item_section.item_list)}
				{/each}
			{/if}
		</div>
	</div>
</div>

{#snippet row_items(item_section: DisplayCard[])}
	<div
		style="display: grid; gap: {GAP}px; grid-template-columns: repeat({num_cols}, 1fr); height: {ITEM_HEIGHT}px; margin: {GAP}px;"
	>
		{#each item_section as card (card.printing_id)}
			<Card
				isOwned={card.is_owned === 1}
				data={card}
				clickCard={(id: number) => {
					if (clickCard) {
						clickCard(id);
					}
				}}
			/>
		{/each}
	</div>
{/snippet}

<!-- <div class="cards-list">
	{#each cards as card (card.printing_id)}
		<Card
			isOwned={card.is_owned === 1}
			data={card}
			clickCard={(id: number) => {
				if (clickCard) {
					clickCard(id);
				}
			}}
		/>
	{/each}
</div> -->

<style>
	.scroll-section {
		flex: 1;
		min-height: 0;
		overflow-y: auto;
	}
	/* .cards-list {
		padding: 1.1rem 1.1rem;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 0.8rem;
	} */
</style>
