# Weather Dashboard

A modern, responsive weather dashboard built with React + Vite that fetches real-time weather data from the Indian API.

## Features

- 🔍 **City Search**: Search for weather information by city name
- 🌤️ **Weather Display**: Shows current temperature, conditions, and weather icons
- 📊 **Detailed Information**: Displays humidity, pressure, and wind speed
- 📅 **Current Date**: Shows the current date with the weather
- ⚡ **Loading States**: Smooth loading spinner while fetching data
- ❌ **Error Handling**: User-friendly error messages for invalid cities
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful gradient background with card-based design
- ✨ **Hover Effects**: Subtle animations and transitions
- 🇮🇳 **Dual API Support**: Automatically tries Indian cities first, then global cities

## Project Structure

```
src/
  components/
    SearchBar.jsx     # Search input component
    WeatherCard.jsx   # Weather display card
    Loader.jsx        # Loading spinner component
  services/
    weatherService.js # API service for Indian API
  App.jsx            # Main application component
  App.css            # Styling with modern design
```

## Setup Instructions

### 1. Get Indian API Key

1. Visit [Indian API Weather](https://indianapi.in/weather-api)
2. Sign up for a free account (1000 requests included)
3. Get your API key from your dashboard

### 2. Configure API Key

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit the `.env` file and replace `your_indian_api_key_here` with your actual API key:

```
VITE_INDIAN_API_KEY=your_actual_indian_api_key_here
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

## Usage

1. Open the application in your browser
2. Type a city name in the search input (e.g., "Mumbai", "Delhi", "London")
3. Click the "Search" button or press Enter
4. View the current weather information for that city

**Note**: The app first tries to get data from Indian cities API, and if that fails, it falls back to the global weather API.

## Technologies Used

- **React 19** - Modern React with functional components and hooks
- **Vite** - Fast build tool and development server
- **Indian API** - Real-time weather data for Indian and global cities
- **CSS3** - Modern styling with gradients and animations
- **JavaScript ES6+** - Modern JavaScript features

## Features Implementation

- ✅ Functional components with React hooks
- ✅ Async/await for API calls
- ✅ Optional chaining and destructuring
- ✅ Proper state management
- ✅ Loading and error states
- ✅ Responsive design
- ✅ Modern card-based UI
- ✅ Gradient background
- ✅ Hover effects and transitions
- ✅ Clean typography
- ✅ Dual API support (Indian + Global)

## API Endpoints

The application fetches weather data from:
- **Indian Cities**: `https://weather.indianapi.in/india/weather?city={city}`
- **Global Cities**: `https://weather.indianapi.in/global/current?location={city}`

## Error Handling

- **404 Error**: Shows "City not found" message for invalid cities
- **Network Errors**: Displays appropriate error messages
- **Loading States**: Shows spinner during API calls
- **Input Validation**: Prevents empty searches

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT License - feel free to use this project for learning or commercial purposes.
