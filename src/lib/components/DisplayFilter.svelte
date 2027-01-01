<script lang="ts">
	import type { CardType, RarityOption } from '$lib/types';
	import DropdownList from './DropdownList.svelte';
	import Fa from 'svelte-fa';
	import { faTimes } from '@fortawesome/free-solid-svg-icons';

	type Props = {
		total?: number;
		rarity?: string[];
		numFiltered?: number;
		search?: string;
		talents?: string[];
		cardType?: CardType;
		rarity_options?: RarityOption[];
	};

	let {
		total = 0,
		rarity = $bindable([]),
		search = $bindable(''),
		talents = $bindable([]),
		cardType = $bindable('all cards'),
		numFiltered = 0,
		rarity_options = []
	}: Props = $props();

	const cardTypeList = [
		{ label: 'All Cards', value: 'all cards' },
		{ label: 'Owned', value: 'owned' },
		{ label: 'Missing', value: 'missing' }
	];

	function clearAll() {
		rarity = [];
		search = '';
		talents = [];
		cardType = 'all cards';
	}
	function removeRarity(value: string) {
		rarity = rarity.filter((r) => r !== value);
	}
</script>

<!-- ######################################################################################## -->
<!-- CORE CODE -->
<!-- ######################################################################################## -->
<div class="filtered-vals">
	<!-- Show total number of cards and number filtered -->
	<div style="display: flex; align-items: center; gap: .3rem;">
		<span style="font-weight: 700; color: var(--color-neutral-dark);">
			{numFiltered === total ? total : numFiltered}
		</span>
		{#if numFiltered !== total}
			of {total}
		{/if}
		cards
	</div>

	<!-- Searched Value -->
	{#if search !== ''}
		{@render tag(`"${search}"`, 'var(--color-main)', () => {
			search = '';
		})}
	{/if}

	<!-- Rarities Filtered -->
	{@render displayRarities()}

	<!-- Talents Filtered -->
	{@render displayTalent()}

	<!-- Display Card Type -->
	{#if cardType !== 'all cards'}
		{@render displayCardType()}
	{/if}

	<!-- Clear all button to clear all filters -->
	{#if numFiltered !== total}
		<button onclick={clearAll} class="clear-btn" style="font-size: 0.9rem;">Clear All</button>
	{/if}

	<!-- Empty -->
	<div style="flex: 1;"></div>

	<!-- Items Type -->
	<div>
		<DropdownList bind:value={cardType} elements={cardTypeList} />
	</div>
</div>

<!-- ######################################################################################## -->
<!-- DISPLAY RARITY TAGS -->
<!-- ######################################################################################## -->
{#snippet displayRarities()}
	{#if rarity.length < 5}
		{#each rarity as r (r)}
			{@render tag(r, rarity_options.filter((rare) => rare.id === r)[0].hex, () => {
				removeRarity(r);
			})}
		{/each}
	{:else}
		<!-- Consolidate list of rarities if it gets more then 5 -->
		{@render tag(`${rarity.length} rarities`, 'var(--color-main)', () => {
			rarity = [];
		})}
	{/if}
{/snippet}

<!-- ######################################################################################## -->
<!-- DISPLAY TALENTS TAGS -->
<!-- ######################################################################################## -->
{#snippet displayTalent()}
	{#if talents.length < 5}
		{#each talents as t (t)}
			{@render tag(t, 'var(--color-main)', () => {
				talents = talents.filter((talent) => talent !== t);
			})}
		{/each}
	{:else}
		<!-- Consolidate list of rarities if it gets more then 5 -->
		{@render tag(`${talents.length} talents`, 'var(--color-main)', () => {
			talents = [];
		})}
	{/if}
{/snippet}

<!-- ######################################################################################## -->
<!-- DISPLAY Card Type -->
<!-- ######################################################################################## -->
{#snippet displayCardType()}
	{@render tag(cardType.toUpperCase(), 'var(--color-main)', () => {
		cardType = 'all cards';
	})}
{/snippet}

<!-- ######################################################################################## -->
<!-- Reusable for all the rest -->
<!-- ######################################################################################## -->
{#snippet tag(displayVal: string, color: string, callback: () => void)}
	<button class="tag active" style={`--color: ${color};`} onclick={callback}>
		<div>
			{displayVal}
		</div>
		<Fa icon={faTimes} />
	</button>
{/snippet}

<style>
	.filtered-vals {
		display: flex;
		gap: var(--gap);
		color: var(--color-neutral-mid);
		font-size: 0.9rem;
		margin: 0.5rem 1.1rem 0rem;
		padding-bottom: 0.5rem;
		padding-left: 0.2rem;
		border-bottom: 1px solid color-mix(in srgb, var(--color-neutral-mid) 50%, #fff);
	}
	.clear-btn {
		transition: all ease 0.2s;
		font-size: 0.8rem;
	}
	.clear-btn:hover {
		color: var(--color-main);
	}
</style>
