<script lang="ts">
	import { browser } from '$app/environment';
	import { getWeatherByCity, type WeatherData } from '$lib/weatherService';
	import WeatherCard from './WeatherCard.svelte';
	import SearchBar from './SearchBar.svelte';

	let weatherData: WeatherData | null = null;
	let loading = false;
	let error: string | null = null;
	let searchHistory: string[] = browser
		? JSON.parse(localStorage.getItem('weatherSearchHistory') || '[]')
		: [];

	async function handleSearch(city: string) {
		if (!city.trim()) {
			error = 'Please enter a city name';
			return;
		}

		loading = true;
		error = null;

		try {
			weatherData = await getWeatherByCity(city);

			if (!searchHistory.includes(city)) {
				searchHistory = [city, ...searchHistory.slice(0, 4)];
				if (browser) {
					localStorage.setItem('weatherSearchHistory', JSON.stringify(searchHistory));
				}
			}
		} catch (err) {
			error = err instanceof Error ? err.message : 'An error occurred';
			weatherData = null;
		} finally {
			loading = false;
		}
	}

	function handleHistoryClick(city: string) {
		handleSearch(city);
	}

	function clearHistory() {
		searchHistory = [];
		if (browser) {
			localStorage.removeItem('weatherSearchHistory');
		}
	}
</script>

<main class="min-h-screen bg-white">
	<nav class="border-b border-gray-200 bg-white px-6 py-4 shadow-sm">
		<div class="mx-auto max-w-6xl">
			<h1 class="text-2xl font-bold text-gray-900">Weather</h1>
		</div>
	</nav>

	<div class="bg-linear-to-b from-gray-50 to-white px-6 py-16 sm:py-24">
		<div class="mx-auto max-w-2xl">
			<div class="mb-12 text-center">
				<h2 class="mb-4 text-4xl font-bold text-gray-900 sm:text-5xl">Check the Weather</h2>
				<p class="text-lg text-gray-600">Find weather information for any city worldwide</p>
			</div>

			<SearchBar on:search={(e) => handleSearch(e.detail)} {loading} />
		</div>
	</div>

	<div class="mx-auto max-w-2xl px-6 py-12">
		{#if error}
			<div class="mb-6 flex items-start rounded-lg border border-red-200 bg-red-50 p-4">
				<svg class="mr-3 h-5 w-5 shrink-0 text-red-600" fill="currentColor" viewBox="0 0 20 20">
					<path
						fill-rule="evenodd"
						d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
						clip-rule="evenodd"
					/>
				</svg>
				<div>
					<h3 class="font-semibold text-red-900">Error</h3>
					<p class="text-sm text-red-800">{error}</p>
				</div>
			</div>
		{/if}

		{#if loading}
			<div class="flex justify-center py-16">
				<div class="flex flex-col items-center">
					<div
						class="mb-4 h-8 w-8 animate-spin rounded-full border-2 border-gray-300 border-t-blue-600"
					></div>
					<p class="text-gray-600">Loading weather data...</p>
				</div>
			</div>
		{:else if weatherData}
			<WeatherCard {weatherData} />
		{:else if !error}
			<div class="rounded-lg border border-dashed border-gray-300 bg-gray-50 py-16 text-center">
				<svg
					class="mx-auto mb-4 h-12 w-12 text-gray-400"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
					/>
				</svg>
				<p class="text-gray-600">Search for a city to see the weather</p>
			</div>
		{/if}
	</div>

	{#if searchHistory.length > 0 && !weatherData}
		<div class="border-t border-gray-200 bg-gray-50 px-6 py-12">
			<div class="mx-auto max-w-2xl">
				<div class="mb-6 flex items-center justify-between">
					<h3 class="text-sm font-semibold tracking-wide text-gray-900 uppercase">
						Recent Searches
					</h3>
					<button
						onclick={clearHistory}
						class="text-sm font-medium text-gray-600 hover:text-gray-900"
					>
						Clear
					</button>
				</div>
				<div class="flex flex-wrap gap-2">
					{#each searchHistory as city}
						<button
							onclick={() => handleHistoryClick(city)}
							class="rounded-full border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition hover:border-gray-400 hover:bg-gray-50"
						>
							{city}
						</button>
					{/each}
				</div>
			</div>
		</div>
	{/if}

	<footer class="border-t border-gray-200 bg-white px-6 py-8">
		<div class="mx-auto max-w-6xl text-center text-sm text-gray-600">
			<p>Powered by OpenWeatherMap API</p>
		</div>
	</footer>
</main>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family:
			-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
	}
</style>
