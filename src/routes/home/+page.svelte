<script lang="ts">
	import { tick } from 'svelte';
	import Navbar from './Navbar.svelte';
	import Sidebar from './Sidebar.svelte';
	// import { CARDS } from '$lib/data/card_data';
	import CardModal from './CardModal.svelte';
	import type { Resp } from './+page.server.ts';
	import type { CardType, DisplayCard, SortField } from '$lib/types';
	import { getIdentifier, search } from '$lib/format';
	import Gallery from './Gallery.svelte';
	import DisplayFilter from '$lib/components/DisplayFilter.svelte';
	import { page } from '$app/state';
	import { SvelteURLSearchParams } from 'svelte/reactivity';

	// Data loaded
	let { data }: { data: Resp } = $props();

	// INIT
	// const page_size = $derived(Number(page.url.searchParams.get('size')) || 60);

	// FILTER
	let q = $state(''); // Search Query
	let r = $state([]); // Filter Rarity
	let t = $state([]); // Filter Talents
	let s = $state([]); // Filter by Set Num
	let ct: CardType = $state('all cards'); // Search Card Type
	let sortBy: SortField = $state('rarity');
	let display_cards: DisplayCard[] = $state([]);
	let hasMore = $state(false);
	let modalOpen = $state(false);

	// States
	let modal_id: number | null = $state(null);
	let navBarComponent = $state<ReturnType<typeof Navbar> | null>(null);

	// Copy the server data into the list, re-runs on page loads when data from $props is changed.
	$effect(() => {
		if (data.cardList.length > 0) {
			display_cards = data.cardList;
			hasMore = data.has_more;
		}
	});

	// Fetch data after user performs a filtering.
	$effect(() => {
		if (r || q || t || s) {
			refreshTable(false);
		}
	});

	function handleKeyDown(e: KeyboardEvent) {
		const target = e.target as HTMLElement | null;
		// Check if typing into a proper text field
		const isTyping =
			target &&
			(target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

		if (e.key === 'Enter' && !isTyping) {
			e.preventDefault();
			handleModal('enter');
		} else if (e.key === 'Escape' && !isTyping) {
			e.preventDefault();
			handleModal('esc');
		}
	}

	function refreshTable(is_load_more: boolean) {
		// Add String as url
		const params = new SvelteURLSearchParams({
			start: is_load_more ? String(display_cards.length) : '0',
			search: q
		});
		// Add array as url
		for (const v of r) params.append('rarity', v);
		for (const v of t) params.append('talent', v);
		for (const v of s) params.append('set', v);

		fetch(`/api/printings?${params}`, { method: 'GET' })
			.then((r) => r.json())
			.then((d: { data: DisplayCard[]; has_more: boolean }) => {
				if (is_load_more) display_cards.push(...d.data);
				else display_cards = d.data;
				hasMore = d.has_more;
			});
	}

	// Handle Modal when opening with Enter key press
	function handleModal(type: 'enter' | 'esc') {
		// if (cards.length === 0) return;
		// // modal closed and attempt to open
		// if (!modalOpen && type === 'enter') {
		// 	const cardId = getIdentifier(cards[0]);
		// 	const ownedCard = card_data['ownedCards'].filter((d) => d.id === cardId);
		// 	selectedCard = cards[0];
		// 	selectedCard.owned = true;
		// 	selectedCard.qty = ownedCard.length > 0 ? ownedCard[0].qty : 0;
		// 	selectedCard.location = ownedCard.length > 0 ? ownedCard[0].location : '';
		// 	modalOpen = true;
		// }
		// // modal is Open and attempt to save and close
		// // modal is open and attempt to close without saving
		// else if (modalOpen) {
		// 	modalOpen = false;
		// 	// Wait for DOM to destroy CardModal completely
		// 	tick().then(() => {
		// 		navBarComponent?.focusSearch();
		// 	});
		// }
	}
</script>

<!-- Event Handler for key press -->
<svelte:window onkeydown={handleKeyDown} />
{display_cards.length}
<Navbar
	bind:query={q}
	bind:sort={sortBy}
	bind:this={navBarComponent}
	searchEnter={() => handleModal('enter')}
	searchEscape={() => console.log('ESC Press')}
/>
<div class="wrapper">
	<Sidebar
		bind:rarity={r}
		bind:talents={t}
		bind:setNum={s}
		talent_options={data.options.talents}
		set_options={data.options.sets}
	/>
	<div style="display: flex; flex: 1; flex-direction: column;">
		<div style="margin-right: 10px;">
			<DisplayFilter
				total={data.totalCards}
				bind:rarity={r}
				numFiltered={display_cards.length}
				bind:search={q}
				bind:talents={t}
				bind:cardType={ct}
			/>
		</div>
		<!-- <div class="scroll-section"> -->
		<Gallery
			cards={display_cards}
			clickCard={(id: number) => {
				modal_id = id;
				modalOpen = true;
			}}
		/>
		<!-- {#if hasMore}
				<div class="footer">
					<button class="button" onclick={() => refreshTable(true)}>Load More</button>
				</div>
			{/if} -->
		<!-- </div> -->

		<CardModal
			modalEnter={() => handleModal('enter')}
			modalEscape={() => handleModal('esc')}
			bind:printing_id={modal_id}
			bind:isOpen={modalOpen}
		/>
	</div>
</div>

<style>
	.wrapper {
		flex: 1;
		display: flex;
		min-height: 0;
	}
	.scroll-section {
		flex: 1;
		overflow-y: scroll;
	}
	.footer {
		margin-top: 1rem;
		display: flex;
		align-items: center;
		gap: 0.9rem;
		justify-content: center;
		white-space: nowrap;
		margin-bottom: 3rem;
	}
	.button {
		padding: 0.7rem 3rem;
		border: 1px solid rgba(0, 0, 0, 0.2);
		font-weight: bold;
		font-size: 1rem;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		color: rgba(0, 0, 0, 0.7);
		transition: ease 0.5s all;
	}
	.button:hover {
		transform: scale(1.2);
		color: white;
		border-color: #d4883b;
		background-color: #d4883b;
	}
</style>
