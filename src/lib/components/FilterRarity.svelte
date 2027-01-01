<script lang="ts">
	import type { RarityOption } from '$lib/types';
	import ClickableDiv from './ClickableDiv.svelte';

	let { value = $bindable([]), options = [] }: { value?: string[]; options?: RarityOption[] } =
		$props();

	let rarities = $derived(
		options.map((r) => {
			return { label: r.id, isActive: value.includes(r.id), color: r.hex };
		})
	);
</script>

<div class="rarity-list">
	{#each rarities as r (r.label)}
		<ClickableDiv
			style={`--color: ${r.color};`}
			class={value.includes(r.label) ? 'tag active' : 'tag'}
			onclick={() => {
				if (value.includes(r.label)) {
					value = value.filter((v) => v !== r.label);
					return;
				}
				value.push(r.label);
				if (value.length === rarities.length) value = [];
			}}><div>{r.label}</div></ClickableDiv
		>
	{/each}
</div>

<style>
	.rarity-list {
		display: flex;
		gap: var(--gap);
		flex-wrap: wrap;
	}
</style>
