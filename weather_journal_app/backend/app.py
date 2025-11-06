from flask import Flask, jsonify, request
import random

app = Flask(__name__)

@app.route('/')
def home():
    return "Backend is running!"

@app.route('/weather')
def weather():
    city = request.args.get('city', 'Unknown')
    # Generate dummy weather data
    data = {
        "city": city,
        "temperature": round(random.uniform(10, 35), 2),
        "description": random.choice(["Sunny", "Cloudy", "Rainy", "Windy"])
    }
    return jsonify(data)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
