import requests

# Replace with your OpenWeather API key
API_KEY = "3660789307176542ffe944b8cbec9c7c"
BASE_URL = "https://api.openweathermap.org/data/2.5/weather"

def get_weather(city):
    """Fetch weather data for a given city"""
    params = {
        "q": city,
        "appid": API_KEY,
        "units": "metric"  # Celsius
    }
    response = requests.get(BASE_URL, params=params)
    if response.status_code == 200:
        data = response.json()
        main = data["main"]
        weather = data["weather"][0]
        print(f"\n📍 City: {data['name']}")
        print(f"🌡️ Temperature: {main['temp']}°C")
        print(f"💧 Humidity: {main['humidity']}%")
        print(f"🌥️ Condition: {weather['description'].title()}")
    else:
        print("❌ City not found. Try again.")

if __name__ == "__main__":
    print("=== Weather App ===")
    while True:
        city = input("\nEnter city name (or 'quit' to exit): ")
        if city.lower() == "quit":
            print("Goodbye! 👋")
            break
        get_weather(city)
