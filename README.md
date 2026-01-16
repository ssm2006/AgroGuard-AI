# AgroGuard AI – Smart AI-Based Agriculture Platform

AgroGuard AI is an end-to-end smart agriculture solution designed to empower farmers with AI-driven insights, real-time weather data, and a direct-to-market trade system.

## Features

1.  **AI Plant Disease Detection**: Universal support for all crops. Upload an image of a plant leaf to get an instant diagnosis, severity report, and treatment plan.
2.  **Smart Dashboard**: Real-time weather integration via Google Weather API (simulated for demo) and placeholders for IoT soil sensors.
3.  **AI Crop Advisory**: Personalized irrigation, fertilizer, and pest management advice based on crop type and environmental conditions.
4.  **Multilingual AI Chatbot**: A smart assistant for farmer queries, with a roadmap for Google Gemini AI integration.
5.  **Transparent Marketplace**:
    *   **Buy**: Direct access to high-quality seeds, fertilizers, and pesticides.
    *   **Sell**: List harvests directly for corporate buyers, eliminating middlemen and increasing farmer income.

## Tech Stack

*   **Frontend**: HTML5, CSS3 (Green-themed, Mobile-responsive), JavaScript (ES6)
*   **Backend**: Python Flask
*   **AI Logic**: Rule-based simulation (Hackathon-ready prototype)
*   **API**: Integrated Google Weather API mock service

## Getting Started

1.  Install dependencies:
    ```bash
    pip install flask requests
    ```
2.  Run the application:
    ```bash
    python app.py
    ```
3.  Open your browser and navigate to `http://127.0.0.1:5000`

## Future Scope

*   **IoT Integration**: Real-time soil moisture, pH, and NPK sensor data.
*   **Advanced AI**: Implementation of CNN models (TensorFlow/PyTorch) for 100+ crop varieties.
*   **Gemini AI**: Deep integration for multilingual voice-based chatbot support.
*   **Predictive Analytics**: Market price forecasting and yield prediction.
