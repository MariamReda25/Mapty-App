# 🏋️ Workout Map Tracker

A location-based workout tracking application that visualizes your fitness activities on an interactive map. Drop pins where you exercise, log your workouts, and track your fitness journey geographically.

## 📖 Project Overview

Workout Map Tracker is an asynchronous web application that combines geolocation services with interactive mapping to help users log and visualize their workouts. The app automatically detects your current location, allows you to place workout markers on a map, and stores all your fitness data locally for persistent tracking.

**Key Highlights:**

- Real-time geolocation detection
- Interactive map interface with custom workout markers
- Persistent local storage for workout history
- Click-to-view workout details
- Form-based workout entry system

## 🛠️ Tech Stack

### Frontend

- **HTML5** - Semantic markup and structure
- **CSS3** - Styling and responsive design
- **JavaScript (ES6+)** - Application logic and async operations

### APIs & Libraries

- **Geolocation API** - Browser-based location services
- **Leaflet.js / Mapbox / Google Maps** - Interactive mapping library
- **LocalStorage API** - Client-side data persistence

## 🏗️ Architecture

The application follows an asynchronous, event-driven architecture:
![Mapty App Architecture Flowchart](./Mapty-flowchart.png)

### Data Flow

1. **Initialization**: App loads and requests user location asynchronously
2. **Map Rendering**: Map centers on user's coordinates
3. **Data Loading**: Workouts retrieved from localStorage and rendered
4. **User Interaction**: Click events trigger form display or workout selection
5. **Data Persistence**: New workouts saved to localStorage immediately
6. **Visual Update**: Map updates with new markers in real-time

## ✨ Features

### Core Features

- 📍 **Auto-Location Detection** - Automatically centers map on your current location
- 🗺️ **Interactive Map** - Click anywhere to log a workout at that location
- 📝 **Workout Logging** - Record workout type, duration, distance, and notes
- 💾 **Persistent Storage** - All workouts saved locally and survive page refreshes
- 🎯 **Workout Markers** - Visual pins on map for each logged workout
- 👆 **Click to View** - Tap any workout marker to see full details
- 📊 **Workout List** - Sidebar view of all logged workouts
- 🔄 **Auto-Pan** - Map automatically moves to workout location when selected

## 🚀 How to Run the Project

### Prerequisites

- Modern web browser with JavaScript enabled
- Geolocation permission granted
- Internet connection (for map tiles)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/yourusername/workout-map-tracker.git
cd workout-map-tracker
```

2. **Open in browser**

```bash
# Option 1: Direct file open
open index.html

```

3. **Grant permissions**
   - Allow geolocation access when prompted
   - Click anywhere on map to create your first workout!

## 📌 Project link on Vercel :

[Live Demo ](https://mapty-app-sable.vercel.app/)

💡 This project was inspired by Jonas Schmedtmann’s “The Complete JavaScript Course”


## 🙏 Acknowledgments

- Course material from [Jonas Schmedtmann's JavaScript Course](https://www.udemy.com/course/the-complete-javascript-course/)


