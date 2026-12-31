<script lang="ts">
	import type { DisplayCard } from '$lib/types';

	// -----------------------------------------------------------------------------------------
	// PROPERTIES / LOCAL STATES
	// -----------------------------------------------------------------------------------------
	let {
		isOwned,
		data,
		clickCard
	}: { isOwned: boolean; data: DisplayCard; clickCard?: (printing_id: number) => void } = $props();

	const styleStr = $derived(
		data.colors
			.map((c, i) => {
				return `--color${i}: ${c};`;
			})
			.join(' ')
	);
	const wrapperClass = $derived(
		data.colors.length > 1 ? 'dual' : data.colors.length === 0 ? '' : 'tinted'
	);
	const setStyle = $derived(`--color: ${data.set_color};`);

	function clicked() {
		if (clickCard) clickCard(data.printing_id);
		else window.location.href = data.ref_url;
	}
</script>

<button style={styleStr} class={`card ${wrapperClass}`} onclick={clicked}>
	<div class="img-wrapper">
		<img
			src={`/api/printings/${data.printing_id}/art`}
			alt={data.art_url}
			loading="lazy"
			decoding="async"
		/>
		{#if isOwned}
			<span class="owned tag active"><div>OWNED</div></span>
		{/if}
	</div>
	<div class="card-details">
		<div class="card-name">{data.name_en}</div>
		<div class="set" style={setStyle}><span>{data.card_number}</span></div>
	</div>
</button>

<style>
	.card {
		border-radius: 10px;
		background-color: white;
		border: 1.5px solid #e2e7f1;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		/* Keep the card on its own GPU layer, so the image isn't re-drawn
		   differently while the hover lift animates (that caused the jumpy art text). */
		will-change: transform;
		transition:
			transform 0.2s ease,
			box-shadow 0.2s ease,
			border-color 0.2s ease;
		text-align: left;
		min-height: 250px;
	}
	.card:hover {
		border-color: color-mix(in srgb, var(--color-main) 70%, #fff);
		transform: translateY(-2px);
		box-shadow: 0 6px 18px rgba(38, 42, 54, 0.14);
	}
	/* #################################################################################################### */
	/* CARD COLOR */
	/* #################################################################################################### */
	.card.tinted {
		background-color: color-mix(in srgb, var(--color0) 22%, #fff);
		border-color: color-mix(in srgb, var(--color0) 70%, #fff);
	}
	.card.dual {
		border-top-color: color-mix(in srgb, var(--color1) 70%, #fff);
		border-bottom-color: color-mix(in srgb, var(--color0) 70%, #fff);
		border-left-color: color-mix(in srgb, var(--color0) 70%, #fff);
		border-right-color: color-mix(in srgb, var(--color1) 70%, #fff);
		background: linear-gradient(
			90deg,
			color-mix(in srgb, var(--color0) 22%, #fff) 0%,
			color-mix(in srgb, var(--color0) 22%, #fff) 40%,
			color-mix(in srgb, var(--color1) 22%, #fff) 60%,
			color-mix(in srgb, var(--color1) 22%, #fff) 100%
		);
	}
	.card.dual .card-details {
		/* Soft mid-blend: each color holds near its side, then fades into the other. */
		background: linear-gradient(
			45deg,
			color-mix(in srgb, var(--color0) 22%, #fff) 0%,
			color-mix(in srgb, var(--color0) 22%, #fff) 40%,
			color-mix(in srgb, var(--color1) 22%, #fff) 60%,
			color-mix(in srgb, var(--color1) 22%, #fff) 100%
		);
	}

	/* #################################################################################################### */
	/* IMAGE */
	/* #################################################################################################### */
	.card .img-wrapper {
		aspect-ratio: 100 / 140;
		overflow: hidden;
		position: relative;
	}
	.owned {
		position: absolute;
		left: 0.3rem;
		bottom: 0.3rem;
		background: #54bf96;
		border-color: #54bf96;
		border-radius: 5px;
		color: white;
		letter-spacing: 0.1em;
	}

	.card .img-wrapper img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: top;
		-webkit-user-drag: none;
		user-select: none;
	}

	.card .card-details {
		padding: 0.4rem 0.5rem;
		gap: 0.12rem;
		display: flex;
		flex-direction: column;
	}

	.card .card-details .card-name {
		font-size: 0.75rem;
		font-weight: 700;
		white-space: nowrap;
		text-overflow: ellipsis;
		overflow: hidden;
		line-height: 1.3;
	}

	.card .card-details .set span {
		padding: 2px 5px;
		background: color-mix(in srgb, var(--color) 60%, #fff);
		font-size: 0.7rem;
		color: white;
		font-weight: 700;
		border-radius: 6px;
	}
</style>
