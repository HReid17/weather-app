# 🌤️ React Weather App  

A responsive React-based weather application that allows users to search for locations, view real-time weather conditions, and save favourite cities for quick access. Built with React and powered by the OpenWeather API.  

---

## 📌 Features  
- 🔍 Search locations by city name (e.g., London, New York).  
- 🌡 View current weather including temperature, condition icon, and city name.  
- ⭐ Save favourites for instant access.  
- 📂 Dropdown menu for quick switching between saved locations.  
- 🚫 Duplicate prevention to avoid saving the same location twice.  
- ✅ Validation checks to ensure only real, valid locations are saved.  
- 🔔 Popup feedback when saving locations or encountering errors.  

---

## 🛠️ Technologies Used  
- ⚛️ React – UI rendering and state management  
- 📜 JavaScript (ES6+)  
- 🎨 CSS – custom styling  
- ☁️ OpenWeather API – real-time weather data  
- ⚡ Vite – fast build and development tool  

---

## 💻 Installation & Running the App  

1. Clone the repository  
   ```bash
   git clone https://github.com/<your-username>/react-weather-app.git
   cd react-weather-app


2. Install dependencies

    npm install


3. Set up environment variables

Create a file named .env in the root directory.

Add your OpenWeather API key:
    VITE_OPENWEATHER_API_KEY=your_api_key_here


4. Run the development server

    npm run dev


5. Open your browser and go to:
http://localhost:5173

---

## 💡 Usage

1. Search – Type a city name and press Enter.
2. Save Location – Click "Save Location" to add it to favourites.
3. View Favourites – Open "My Locations" dropdown and pick a city.
4. Weather Display – Sidebar shows condition icon, temperature, and city name.

---

## 📝 To-Do / Future Improvements

📍 Add geolocation support to detect user’s location.
📱 Improve mobile responsiveness.
