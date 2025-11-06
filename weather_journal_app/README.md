# Weather Journal App : 
A small full-stack app where users can:
Enter a city name
Fetch real-time weather data from an external API (OpenWeatherMap)
Add their own notes (“journal entries”) about the weather
View a list of past entries dynamically stored in a database (MySQL)

# Architecture
Frontend: React (or Vanilla JS if you prefer simplicity)
Backend: Python Flask (REST API)
Database: MySQL

# folder structure
weather-journal/
│
├── backend/
│   ├── app.py
│   ├── db.py
│   ├── requirements.txt
│   └── models.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
└── README.md

❯ docker-compose up --build   