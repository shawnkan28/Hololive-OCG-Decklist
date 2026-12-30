<script lang="ts">
	import Card from '$lib/components/Card.svelte';
	import type { DisplayCard } from '$lib/types';

	let { cards, clickCard }: { cards: DisplayCard[]; clickCard?: (id: number) => void } = $props();

	const MIN_WIDTH = 180;

	let screen_width = $state(0);
	let num_cols = $state(9);


</script>

<div class="cards-list" bind:clientWidth={screen_width}>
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
</div>
<div>{screen_width}</div>

<style>
	.cards-list {
		padding: 1.1rem 1.1rem;
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
		gap: 0.8rem;
	}
</style>
