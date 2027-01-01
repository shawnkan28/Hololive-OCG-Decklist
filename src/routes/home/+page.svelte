<script lang="ts">
	import Navbar from './Navbar.svelte';
	import Sidebar from './Sidebar.svelte';
	import CardModal from './CardModal.svelte';
	import type { Resp } from './+page.server.ts';
	import type { CardType, DisplayCard } from '$lib/types';
	import Gallery from './Gallery.svelte';
	import DisplayFilter from '$lib/components/DisplayFilter.svelte';
	import { SvelteURLSearchParams } from 'svelte/reactivity';

	const FILTER_DEFAULTS = {
		q: '',
		r: [],
		t: [],
		s: [],
		ct: 'all cards',
		sort_by: JSON.stringify([{ is_ascending: true, value: 'rarity_order' }])
	};

	// Data loaded
	let { data }: { data: Resp } = $props();

	// FILTER
	let q = $state(FILTER_DEFAULTS.q); // Search Query
	let r = $state(FILTER_DEFAULTS.r); // Filter Rarity
	let t = $state(FILTER_DEFAULTS.t); // Filter Talents
	let s = $state(FILTER_DEFAULTS.s); // Filter by Set Num
	let ct: CardType = $state(FILTER_DEFAULTS.ct as CardType); // Search Card Type
	let sort_by: string = $state(FILTER_DEFAULTS.sort_by);
	let display_cards: DisplayCard[] = $state([]);
	let modalOpen = $state(false);
	let last_sort = FILTER_DEFAULTS.sort_by;

	// States
	let modal_id: number | null = $state(null);
	let navBarComponent = $state<ReturnType<typeof Navbar> | null>(null);

	// Copy the server data into the list, re-runs on page loads when data from $props is changed.
	$effect(() => {
		if (data.cardList.length > 0) {
			display_cards = data.cardList;
		}
	});

	// Fetch data after user performs a filtering.
	$effect(() => {
		// if any of the filter was changed
		if (!(
			q === FILTER_DEFAULTS.q &&
			r.length === FILTER_DEFAULTS.r.length &&
			t.length === FILTER_DEFAULTS.t.length &&
			s.length === FILTER_DEFAULTS.s.length &&
			ct === FILTER_DEFAULTS.ct
		)) {
			refreshTable(false);
		}
		if (sort_by !== last_sort) {
			refreshTable(false);
			last_sort = sort_by;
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
			// handleModal('enter');
		} else if (e.key === 'Escape' && !isTyping) {
			e.preventDefault();
			// handleModal('esc');
		}
	}

	function refreshTable(is_load_more: boolean) {
		// Get Filtered Table from Database
		const params = new SvelteURLSearchParams({
			start: is_load_more ? String(display_cards.length) : '0',
			search: q,
			sort: sort_by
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
			});
	}

	// Handle Modal when opening with Enter key press
	// function handleModal(type: 'enter' | 'esc') {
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
	// }
</script>

<!-- Event Handler for key press -->
<svelte:window onkeydown={handleKeyDown} />
<Navbar
	bind:query={q}
	bind:sort={sort_by}
	bind:this={navBarComponent}
	// searchEnter={() => handleModal('enter')}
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

		<Gallery
			cards={display_cards}
			clickCard={(id: number) => {
				modal_id = id;
				modalOpen = true;
			}}
		/>

		<CardModal
			// modalEnter={() => handleModal('enter')}
			// modalEscape={() => handleModal('esc')}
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
</style>
