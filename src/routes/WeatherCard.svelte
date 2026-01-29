<script lang="ts">
	import type { WeatherData } from '$lib/weatherService';

	interface Props {
		weatherData: WeatherData;
	}

	let { weatherData }: Props = $props();

	const weatherEmojis: Record<string, string> = {
		'01d': '☀️', // clear sky day
		'01n': '🌙', // clear sky night
		'02d': '🌤️', // few clouds day
		'02n': '🌥️', // few clouds night
		'03d': '☁️', // scattered clouds day
		'03n': '☁️', // scattered clouds night
		'04d': '☁️', // broken clouds day
		'04n': '☁️', // broken clouds night
		'09d': '🌧️', // shower rain day
		'09n': '🌧️', // shower rain night
		'10d': '🌦️', // rain day
		'10n': '🌧️', // rain night
		'11d': '⛈️', // thunderstorm day
		'11n': '⛈️', // thunderstorm night
		'13d': '❄️', // snow day
		'13n': '❄️', // snow night
		'50d': '🌫️', // mist day
		'50n': '🌫️' // mist night
	};
</script>

<div class="space-y-6">
	<div class="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
		<div class="mb-8 flex items-start justify-between border-b border-gray-100 pb-8">
			<div>
				<h2 class="text-3xl font-bold text-gray-900 sm:text-4xl">
					{weatherData.city}, {weatherData.country}
				</h2>
				<p class="mt-2 text-base text-gray-600 capitalize">{weatherData.description}</p>
			</div>
			<div class="text-6xl sm:text-7xl">{weatherEmojis[weatherData.icon] || '🌤️'}</div>
		</div>

		<div class="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
			<div>
				<p class="text-sm font-medium text-gray-600">Current Temperature</p>
				<p class="mt-2 text-5xl font-bold text-gray-900">{weatherData.temperature}°C</p>
				<p class="mt-1 text-sm text-gray-600">Feels like {weatherData.feelsLike}°C</p>
			</div>
			<div class="grid grid-cols-2 gap-4">
				<div>
					<p class="text-sm font-medium text-gray-600">Min</p>
					<p class="mt-1 text-2xl font-semibold text-gray-900">{weatherData.tempMin}°C</p>
				</div>
				<div>
					<p class="text-sm font-medium text-gray-600">Max</p>
					<p class="mt-1 text-2xl font-semibold text-gray-900">{weatherData.tempMax}°C</p>
				</div>
			</div>
		</div>

		<div class="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
			<div class="rounded-lg bg-gray-50 p-4">
				<p class="text-xs font-semibold tracking-wide text-gray-600 uppercase">Humidity</p>
				<p class="mt-2 text-2xl font-bold text-gray-900">{weatherData.humidity}%</p>
			</div>

			<div class="rounded-lg bg-gray-50 p-4">
				<p class="text-xs font-semibold tracking-wide text-gray-600 uppercase">Pressure</p>
				<p class="mt-2 text-2xl font-bold text-gray-900">{weatherData.pressure}</p>
				<p class="text-xs text-gray-600">mb</p>
			</div>

			<div class="rounded-lg bg-gray-50 p-4">
				<p class="text-xs font-semibold tracking-wide text-gray-600 uppercase">Wind</p>
				<p class="mt-2 text-2xl font-bold text-gray-900">{weatherData.windSpeed}</p>
				<p class="text-xs text-gray-600">m/s</p>
			</div>

			<div class="rounded-lg bg-gray-50 p-4">
				<p class="text-xs font-semibold tracking-wide text-gray-600 uppercase">Clouds</p>
				<p class="mt-2 text-2xl font-bold text-gray-900">{weatherData.cloudiness}%</p>
			</div>

			<div class="rounded-lg bg-gray-50 p-4">
				<p class="text-xs font-semibold tracking-wide text-gray-600 uppercase">Visibility</p>
				<p class="mt-2 text-2xl font-bold text-gray-900">{weatherData.visibility}</p>
				<p class="text-xs text-gray-600">km</p>
			</div>

			<div class="rounded-lg bg-gray-50 p-4">
				<p class="text-xs font-semibold tracking-wide text-gray-600 uppercase">Updated</p>
				<p class="mt-2 text-xs text-gray-600">{new Date().toLocaleTimeString()}</p>
			</div>
		</div>
	</div>
</div>
