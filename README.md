# 🚗 Vehicle Tracker App

A beginner-friendly React project that shows a vehicle moving along a predefined route on an interactive Leaflet map.

##  Features
- Interactive map using **React-Leaflet**
- Vehicle marker moves step-by-step along a route
- Start / Pause / Reset simulation
- Displays live coordinates, timestamp, and calculated speed
- Simple CSS styling (no Tailwind or frameworks)

---

##  Tech Stack
- **React 18**
- **React-Leaflet** and **Leaflet**
- **CSS** for styling
- **JSON** file for dummy data

---
##  Setup Instructions

### 1. Clone or Create Project
```bash
npx create-react-app vehicle-tracker-app
cd vehicle-tracker-app

2. Install Dependencies
npm install react-leaflet leaflet

3. Add the Code

Copy the provided src and public files into your project.

4. Start the Project
npm start


Your app will run at:
 http://localhost:3000/

### Folder Structure
vehicle-tracker-app/
├── public/
│   └── dummy-route.json
├── src/
│   ├── components/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
└── package.json

### How It Works

The route data is fetched from dummy-route.json.

The map shows the full route using Polyline.

Every 2 seconds, the vehicle marker moves to the next point.

Speed is calculated between consecutive points.

## Example Output

A Leaflet map centered on Hyderabad with a small 🚗 moving along a red path.

### References

React Documentation

React-Leaflet Docs

Leaflet Documentation