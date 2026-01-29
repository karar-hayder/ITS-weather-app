import axios from 'axios';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export interface WeatherData {
	city: string;
	country: string;
	temperature: number;
	feelsLike: number;
	humidity: number;
	pressure: number;
	windSpeed: number;
	description: string;
	icon: string;
	tempMin: number;
	tempMax: number;
	visibility: number;
	cloudiness: number;
}

export interface CityData {
	name: string;
	country: string;
	lat: number;
	lon: number;
}

export async function getWeatherByCity(city: string): Promise<WeatherData> {
	try {
		if (!API_KEY) {
			throw new Error(
				'API key not found. Please set VITE_OPENWEATHER_API_KEY in your .env.local file'
			);
		}

		const response = await axios.get(`${BASE_URL}/weather`, {
			params: {
				q: city,
				appid: API_KEY,
				units: 'metric'
			}
		});

		const data = response.data;

		return {
			city: data.name,
			country: data.sys.country,
			temperature: Math.round(data.main.temp),
			feelsLike: Math.round(data.main.feels_like),
			humidity: data.main.humidity,
			pressure: data.main.pressure,
			windSpeed: Math.round(data.wind.speed * 10) / 10,
			description: data.weather[0].description,
			icon: data.weather[0].icon,
			tempMin: Math.round(data.main.temp_min),
			tempMax: Math.round(data.main.temp_max),
			visibility: Math.round(data.visibility / 1000),
			cloudiness: data.clouds.all
		};
	} catch (error) {
		if (axios.isAxiosError(error)) {
			if (error.response?.status === 404) {
				throw new Error('City not found. Please check the spelling and try again.');
			}
			throw new Error(`Error fetching weather data: ${error.message}`);
		}
		throw error;
	}
}

export async function searchCities(cityName: string): Promise<CityData[]> {
	try {
		if (!API_KEY) {
			throw new Error(
				'API key not found. Please set VITE_OPENWEATHER_API_KEY in your .env.local file'
			);
		}

		const response = await axios.get(`${BASE_URL}/find`, {
			params: {
				q: cityName,
				appid: API_KEY,
				type: 'like',
				count: 5
			}
		});

		return response.data.list.map((city: Record<string, unknown>) => {
			const coord = (city.coord as Record<string, unknown>) || {};
			return {
				name: city.name as string,
				country: (city.sys as Record<string, unknown>).country as string,
				lat: coord.lat as number,
				lon: coord.lon as number
			};
		});
	} catch (error) {
		console.error('Error searching cities:', error);
		return [];
	}
}
