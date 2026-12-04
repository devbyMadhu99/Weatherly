# ☀️ Weatherly – Your Smart Weather Companion

Weatherly is a React-based weather application that helps users check real-time weather information for any city. It provides a clean and user-friendly interface with weather details powered by the OpenWeatherMap API.

## 📸 Screenshots

### Weatherly – Main Interface
![Weatherly Main Interface](screenshots/weatherly-home.png)

### Weather Information Card
![Weather Information Card](screenshots/weatherly-card.png)

## ✨ Features

- Search weather information by city name.
- Get real-time weather updates.
- Display current temperature.
- Show feels-like temperature.
- Display humidity.
- Show maximum and minimum temperatures.
- Display weather conditions with icons.
- Attractive UI using Material UI components.
- Weather data fetched using OpenWeatherMap API.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend library |
| Vite | Development and build tool |
| Material UI (MUI) | UI components |
| JavaScript | Application functionality |
| CSS3 | Styling and layout |
| OpenWeatherMap API | Real-time weather data |
| Git & GitHub | Version control and hosting |

## 📦 Libraries Used

- `react` – Building UI components
- `react-dom` – Rendering React components
- `@mui/material` – Material UI components such as TextField, Button, Card, CardContent, CardMedia and Typography
- `@mui/icons-material` – Weather-related icons

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/devbyMadhu99/Weatherly.git
```

### 2. Navigate to the Project Folder

```bash
cd Weatherly
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root:

```env
VITE_API_URL=https://api.openweathermap.org/data/2.5/weather
VITE_API_KEY=your_openweathermap_api_key
```

Replace `your_openweathermap_api_key` with your own API key.

### 5. Start the Development Server

```bash
npm run dev
```

Open the local URL shown in your terminal to view Weatherly.

## 🔑 API Used

Weatherly uses the **OpenWeatherMap API** to fetch current weather information.

Get your API key here:

https://openweathermap.org/api

## 📁 Project Structure

```text
Weatherly/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── App.css
│   ├── WeatherApp.jsx
│   ├── SearchBox.jsx
│   ├── SearchBox.css
│   ├── infoBox.jsx
│   ├── InfoBox.css
│   ├── index.css
│   └── main.jsx
│
├── screenshots/
│   ├── weatherly-home.png
│   └── weatherly-card.png
│
├── .env
├── .gitignore
├── package.json
└── README.md

## 👩‍💻 Developer

**Madhu Yadav**

- GitHub: [@devbyMadhu99](https://github.com/devbyMadhu99)

---

⭐ If you like this project, consider giving it a star!
