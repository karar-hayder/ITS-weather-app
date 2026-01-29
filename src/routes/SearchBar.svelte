<script lang="ts">
	import { createEventDispatcher } from 'svelte';

	interface Props {
		loading?: boolean;
	}

	let { loading = false }: Props = $props();
	let searchInput = $state('');
	const dispatch = createEventDispatcher<{ search: string }>();

	function handleSubmit() {
		dispatch('search', searchInput);
		searchInput = '';
	}

	function handleKeydown(e: KeyboardEvent) {
		if (e.key === 'Enter') {
			handleSubmit();
		}
	}
</script>

<div>
	<div class="flex gap-2 sm:gap-3">
		<input
			type="text"
			bind:value={searchInput}
			onkeydown={handleKeydown}
			placeholder="Search for a city..."
			disabled={loading}
			class="flex-1 rounded-lg border border-gray-300 bg-white px-4 py-3 text-gray-900 placeholder-gray-500 transition focus:border-blue-500 focus:ring-1 focus:ring-blue-500 focus:outline-none disabled:opacity-50 sm:px-6 sm:py-4"
		/>
		<button
			onclick={handleSubmit}
			disabled={loading}
			class="rounded-lg bg-blue-600 px-4 py-3 font-medium text-white transition hover:bg-blue-700 disabled:opacity-50 sm:px-8 sm:py-4"
		>
			{loading ? 'Searching...' : 'Search'}
		</button>
	</div>
</div>
