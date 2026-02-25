# Weather Dashboard

A modern, responsive weather dashboard built with React + Vite that fetches real-time weather data from WeatherAPI.com.

## Features

- 🔍 **City Search**: Search for weather information by city name
- 🌤️ **Weather Display**: Shows current temperature, conditions, and weather icons
- 📊 **Detailed Information**: Displays humidity, pressure, and wind speed
- 📅 **Current Date**: Shows the current date with the weather
- ⚡ **Loading States**: Smooth loading spinner while fetching data
- ❌ **Error Handling**: User-friendly error messages for invalid cities
- 📱 **Responsive Design**: Works perfectly on desktop and mobile devices
- 🎨 **Modern UI**: Beautiful white and dark green theme with card-based design
- ✨ **Hover Effects**: Subtle animations and transitions
- � **Global Coverage**: Works for any city worldwide

## Project Structure

```
src/
  components/
    SearchBar.jsx     # Search input component
    WeatherCard.jsx   # Weather display card
    Loader.jsx        # Loading spinner component
  services/
    weatherService.js # API service for WeatherAPI.com
  App.jsx            # Main application component
  App.css            # Styling with white and green theme
```

## Setup Instructions

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd weather-app
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure API Key (Optional)

The app works with the demo key, but for production use:

1. Visit [WeatherAPI.com](https://www.weatherapi.com/)
2. Sign up for a free account (1 million requests/month)
3. Get your API key from your dashboard

Create a `.env` file in the root directory:

```bash
# Copy the example file
cp .env.example .env
```

Edit the `.env` file and replace `demo` with your actual API key:

```
VITE_WEATHER_API_KEY=your_actual_api_key_here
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
2. Type a city name in the search input (e.g., "London", "New York", "Tokyo")
3. Click the "Search" button or press Enter
4. View the current weather information for that city

## Technologies Used

- **React 19** - Modern React with functional components and hooks
- **Vite** - Fast build tool and development server
- **WeatherAPI.com** - Real-time weather data for global cities
- **CSS3** - Modern styling with white and dark green theme
- **JavaScript ES6+** - Modern JavaScript features

## Features Implementation

- ✅ Functional components with React hooks
- ✅ Async/await for API calls
- ✅ Optional chaining and destructuring
- ✅ Proper state management
- ✅ Loading and error states
- ✅ Responsive design
- ✅ Modern card-based UI
- ✅ White and dark green theme
- ✅ Hover effects and transitions
- ✅ Clean typography
- ✅ Global weather coverage

## API Endpoints

The application fetches weather data from:
- **Current Weather**: `https://api.weatherapi.com/v1/current.json`

## Error Handling

- **400 Error**: Shows "Invalid city name" message
- **401 Error**: Shows "Invalid API key" message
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
