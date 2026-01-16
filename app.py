from flask import Flask, render_template, request, jsonify
import random
import datetime

app = Flask(__name__)

# Mock Database
listed_crops = []

# Mock Disease Data
DISEASES = [
    {
        "name": "Apple Scab",
        "confidence": "94%",
        "severity": "Moderate",
        "symptoms": "Olive-green to black spots on leaves and fruit.",
        "prevention": "Plant resistant varieties, remove fallen leaves.",
        "treatment": "Apply fungicides during the growing season."
    },
    {
        "name": "Tomato Late Blight",
        "confidence": "89%",
        "severity": "High",
        "symptoms": "Water-soaked spots on leaves, white fungal growth.",
        "prevention": "Use certified seeds, avoid overhead irrigation.",
        "treatment": "Copper-based fungicides, remove infected plants."
    },
    {
        "name": "Rice Blast",
        "confidence": "92%",
        "severity": "Critical",
        "symptoms": "Spindle-shaped spots with gray centers on leaves.",
        "prevention": "Balanced fertilization, water management.",
        "treatment": "Silicon fertilizers, systemic fungicides."
    },
    {
        "name": "Potato Early Blight",
        "confidence": "85%",
        "severity": "Low",
        "symptoms": "Small brown spots with concentric rings on older leaves.",
        "prevention": "Crop rotation, proper spacing.",
        "treatment": "Chlorothalonil or Mancozeb sprays."
    }
]

# Mock Weather Data (Simulating Google Weather API)
def get_weather_data():
    # In a real app, this would use requests to call Google Weather API
    # Example: return requests.get(f"https://weather.googleapis.com/v1/...&key={API_KEY}").json()
    return {
        "temperature": "28°C",
        "humidity": "65%",
        "rainfall": "12mm",
        "wind_speed": "15 km/h",
        "alerts": "Mild heatwave expected in next 48 hours."
    }

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/dashboard')
def dashboard():
    weather = get_weather_data()
    return render_template('dashboard.html', weather=weather)

@app.route('/detection')
def detection():
    return render_template('detection.html')

@app.route('/analyze', methods=['POST'])
def analyze():
    # Simulate AI processing
    if 'file' not in request.files:
        return jsonify({"error": "No file uploaded"}), 400
    
    # In a real app, we'd save the file and run a CNN model (e.g., TensorFlow/PyTorch)
    # result = model.predict(image)
    
    # For demo, we return a random disease from our mock data to show universal crop support
    result = random.choice(DISEASES)
    return jsonify(result)

@app.route('/advisory', methods=['POST'])
def advisory():
    data = request.json
    crop_type = data.get('crop', 'General')
    # Simple rule-based advisory for demo
    suggestions = {
        "irrigation": f"Water early in the morning to reduce evaporation. Current humidity suggests moderate watering for {crop_type}.",
        "fertilizer": f"Apply Nitrogen-rich fertilizer for {crop_type} at this growth stage.",
        "pest_risk": "High risk of Aphids due to recent temperature rise. Monitor leaf undersides."
    }
    return jsonify(suggestions)

@app.route('/chatbot')
def chatbot():
    return render_template('chatbot.html')

@app.route('/chat', methods=['POST'])
def chat():
    user_msg = request.json.get('message', '').lower()
    
    # Simple rule-based chatbot for demo
    if "yellow" in user_msg and "tomato" in user_msg:
        response = "Yellowing tomato leaves could indicate Nitrogen deficiency or early blight. Check for spots."
    elif "fertilizer" in user_msg and "wheat" in user_msg:
        response = "For wheat, a balanced N-P-K (20-20-20) fertilizer is generally recommended during the tillering stage."
    elif "water" in user_msg and "rice" in user_msg:
        response = "Rice requires standing water during most of its growth stages, but drainage is needed before harvest."
    else:
        response = "That's a great question! I'm currently using a demo rule-set. In the future, I'll be integrated with Gemini AI for expert multilingual support."
    
    return jsonify({"response": response})

@app.route('/marketplace')
def marketplace():
    return render_template('marketplace.html')

@app.route('/sell', methods=['POST'])
def sell():
    # For demo, we just return success
    data = request.form
    crop_info = {
        "name": data.get('crop_name'),
        "quantity": data.get('quantity'),
        "price": data.get('price'),
        "company": data.get('company_name'),
        "timestamp": datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    }
    listed_crops.append(crop_info)
    return jsonify({"message": f"Crop '{crop_info['name']}' listed successfully. {crop_info['company']} will contact you directly."})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
