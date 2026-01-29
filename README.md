# Weather App

A beautiful, modern weather application built with SvelteKit and TypeScript that allows users to search for cities and get real-time weather data from the OpenWeatherMap API.

## Features

- 🔍 **City Search**: Search for any city in the world
- 🌡️ **Real-time Weather Data**: Get current temperature, humidity, wind speed, and more
- 📱 **Responsive Design**: Works great on desktop, tablet, and mobile
- 🎨 **Beautiful UI**: Modern gradient design with weather-specific emojis
- 💾 **Search History**: Recent searches are saved in local storage
- ⚡ **Fast Performance**: Built with Vite for optimal performance

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- pnpm (or npm/yarn)
- OpenWeatherMap API key (get it free from [https://openweathermap.org/api](https://openweathermap.org/api))

### Installation

1. Clone or navigate to this project directory:

```bash
cd "weather app"
```

1. Install dependencies:

```bash
pnpm install
```

1. Create a `.env.local` file in the root directory and add your OpenWeatherMap API key:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and replace `your_api_key_here` with your actual API key:

```env
VITE_OPENWEATHER_API_KEY=your_actual_api_key_here
```

### Development

Run the development server:

```bash
pnpm dev
```

The app will be available at `http://localhost:5173`

### Building for Production

```bash
pnpm build
```

Preview the production build:

```bash
pnpm preview
```

## How to Use

1. **Search for a City**: Enter a city name in the search bar and press Enter or click the Search button
2. **View Weather**: The app will display current weather conditions, temperature, humidity, wind speed, and more
3. **Check Recent Searches**: Previous searches are saved and can be quickly accessed
4. **Clear History**: Click "Clear" to remove all recent search history

## Weather Information Displayed

- 🌡️ Current Temperature
- 🤔 Feels Like Temperature
- 📊 Min/Max Temperature
- 💧 Humidity
- 🌪️ Wind Speed
- ☁️ Cloudiness
- 👁️ Visibility
- ⛅ Pressure
- 📝 Weather Description

## Project Structure

```text
src/
├── lib/
│   └── weatherService.ts    # OpenWeatherMap API integration
├── routes/
│   ├── +layout.svelte       # Layout component
│   ├── +page.svelte         # Main weather page
│   ├── SearchBar.svelte     # Search input component
│   ├── WeatherCard.svelte   # Weather display component
│   └── layout.css           # Tailwind CSS configuration
└── app.html                 # HTML entry point
```

## Technologies Used

- **SvelteKit**: Modern web framework
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Axios**: HTTP client for API requests
- **OpenWeatherMap API**: Real-time weather data

## API Reference

The app uses the OpenWeatherMap Current Weather API endpoint:

- `GET /data/2.5/weather` - Get current weather by city name

## Getting an OpenWeatherMap API Key

1. Visit [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate a new API key
4. Add it to your `.env.local` file as `VITE_OPENWEATHER_API_KEY`

## License

MIT

## Contributing

Feel free to submit issues and enhancement requests!

## Developing

Once you've created a project and installed dependencies with `npm install` (or `pnpm install` or `yarn`), start a development server:

```sh
npm run dev

# or start the server and open the app in a new browser tab
npm run dev -- --open
```

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
