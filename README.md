Sure! Here is a **clean, professional, GitHub-ready README.md** for your **Weather Search Application** project.
You can copy–paste this directly into your GitHub repo.

---

# 🌤️ Weather Search Application

A full-stack weather search application built as part of a coding assignment.
It includes a **Node.js REST API**, a **custom caching layer**, and a **frontend UI** to search any city and display its live weather details.

---

## 🚀 Features

### 🔍 Search Any City

Fetches real-time weather data using the **OpenWeatherMap Current Weather API**.

### ⚡ High-Performance Backend

* Node.js + Express
* Vendor response caching
* TTL-based expiration
* Max cache entry limit
* LRU-like eviction logic

### 🎨 Clean & Simple Frontend UI

* HTML + CSS + JavaScript
* Displays temperature, humidity, wind, clouds, visibility, sunrise/sunset, etc.
* Shows both **formatted data** and **raw JSON** response.

### 🛡 Error Handling

Handles:

* Invalid city names
* Missing API key
* Network issues

---

## 🏗️ Project Structure

```
weather-search/
├── backend/
│   ├── server.js
│   ├── cache.js
│   ├── package.json
│   └── ...
├── frontend/
│   ├── index.html
│   ├── app.js
│   └── styles.css
├── README.md
└── .gitignore
```

---

## 🧰 Technologies Used

### **Backend**

* Node.js
* Express.js
* Axios
* CORS
* Morgan (logging)

### **Frontend**

* HTML5
* CSS3
* JavaScript (Vanilla)

### **External API**

🌐 **OpenWeatherMap – Current Weather Data**
[https://openweathermap.org/current](https://openweathermap.org/current)

---

📦 Installation & Setup

 **1. Clone the repository**

```bash
git clone https://github.com/<your-username>/weather-search.git
cd weather-search/backend
```

**2. Install backend dependencies**

```bash
npm install
```

 **3. Set your OpenWeatherMap API key**

Get a free API key from [https://openweathermap.org/api](https://openweathermap.org/api)

#### macOS / Linux:

```bash
export OPENWEATHERMAP_API_KEY="your_api_key_here"
```

#### Windows PowerShell:

```powershell
setx OPENWEATHERMAP_API_KEY "your_api_key_here"
```

---

### **4. Start the server**

```bash
npm start
```

Now open your browser:

👉 [http://localhost:3000](http://localhost:3000)

The backend also serves the frontend automatically.



 🌐 API Documentation

 **GET /api/weather?city={cityName}**

 Example:

```
GET http://localhost:3000/api/weather?city=Mumbai
```

#### Sample Response:

```json
{
  "cached": false,
  "cacheKey": "mumbai",
  "requestedAt": "2025-11-26T17:00:00.000Z",
  "data": {
    "city": "Mumbai",
    "country": "IN",
    "temperature": {
      "current": 32,
      "feels_like": 35,
      "min": 29,
      "max": 34,
      "pressure": 1012,
      "humidity": 78
    },
    "weather": [
      {
        "main": "Haze",
        "description": "smoky haze",
        "icon": "50d"
      }
    ],
    "wind": { "speed": 3, "deg": 200 }
  },
  "raw": { ...full vendor response... }
}
```

🧠 Caching Logic

The backend uses a custom in-memory cache.

| Feature     | Description         |
| ----------- | ------------------- |
| TTL         | 10 minutes          |
| Max Entries | 100                 |
| Eviction    | LRU-style           |
| Storage     | In-memory (fastest) |

Environment variables:

```
CACHE_TTL_MS=600000
CACHE_MAX_ENTRIES=100
```
🎨 Frontend Preview

You can use this to add screenshots later:

> **![UI Screenshot Placeholder](#)**
> *(Add screenshots of your UI here after testing your project.)*

 🧪 Testing

Test the API using curl:

```bash
curl "http://localhost:3000/api/weather?city=London"
```

Or use the frontend form in your browser.

🚀 Deployment

The project is made to run locally as required.
But can be deployed on:

* Render
* Railway
* AWS EC2
* Heroku
* Netlify (frontend) + Render (backend)

If you want a **Dockerfile**, ask me!

🤝 Contributing

Pull requests are welcome.
For major features, please open an issue first to discuss.

📄 License

This project is open-source under the **MIT License**.

 ✨ Author

**Shruti Kasar**
Developer — Weather Search Application (Coding Assignment)



Just tell me!
