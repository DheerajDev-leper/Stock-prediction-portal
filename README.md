# 📈 Stock Prediction Portal

A full-stack stock prediction web application built using **React**, **Django REST Framework**, and **TensorFlow (LSTM)**. The application allows users to authenticate, search for stock tickers, visualize historical stock data, analyze moving averages, and compare actual vs. predicted stock prices using a deep learning model.

---

## 🚀 Features

- 🔐 JWT Authentication (Login & Registration)
- 📊 Search stocks using ticker symbols (Yahoo Finance)
- 📈 Historical closing price visualization
- 📉 100-Day Moving Average (DMA)
- 📉 200-Day Moving Average (DMA)
- 🤖 LSTM-based stock price prediction
- 📋 Prediction vs Actual Price comparison
- 📏 Model evaluation using:
  - Mean Squared Error (MSE)
  - Root Mean Squared Error (RMSE)
  - R² Score
- 🌐 RESTful API using Django REST Framework
- 💻 Responsive React frontend

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Axios
- React Router

### Backend
- Django
- Django REST Framework
- JWT Authentication
- Python

### Machine Learning
- TensorFlow / Keras (LSTM)
- Scikit-learn
- NumPy
- Pandas

### Data Source
- Yahoo Finance (yFinance)

### Visualization
- Matplotlib

---

## 📂 Project Structure

```text
Stock-prediction-portal/
│
├── backend/
│   ├── accounts/
│   ├── api/
│   ├── app/
│   ├── manage.py
│   ├── requirements.txt
│   └── stock_prediction_model.keras
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/DheerajDev-leper/Stock-prediction-portal.git
cd Stock-prediction-portal
```

---

### 2️⃣ Backend Setup

```bash
cd backend
```

Create Virtual Environment

```bash
python -m venv venv
```

Activate Virtual Environment

**Windows**

```bash
venv\Scripts\activate
```

**Linux / macOS**

```bash
source venv/bin/activate
```

Install Dependencies

```bash
pip install -r requirements.txt
```


Apply Migrations

```bash
python manage.py migrate
```

Run Backend

```bash
python manage.py runserver
```

---

### 3️⃣ Frontend Setup

```bash
cd ../frontend
```

Install Dependencies

```bash
npm install
```


Run React Application

```bash
npm run dev
```

---

## 📊 Machine Learning Workflow

1. Download historical stock data using **Yahoo Finance**.
2. Preprocess and normalize the closing prices.
3. Generate 100-day sequences for training.
4. Train an **LSTM (Long Short-Term Memory)** model.
5. Save the trained model.
6. Load the model in Django.
7. Predict stock prices on unseen historical data.
8. Compare predicted values with actual values.

---

## 📈 Prediction Output

The application generates:

- Historical Closing Price Chart
- 100-Day Moving Average
- 200-Day Moving Average
- Predicted vs Actual Price Graph

It also reports:

- Mean Squared Error (MSE)
- Root Mean Squared Error (RMSE)
- R² Score

---

## 🔮 Future Improvements

- Predict the next 7–30 trading days
- Buy / Hold / Sell recommendations
- Candlestick charts
- Technical indicators (RSI, MACD, Bollinger Bands)
- News sentiment analysis
- Watchlist functionality
- Portfolio tracking
- Model comparison (LSTM, XGBoost, Random Forest)

---

## ⚠️ Disclaimer

This project is intended for educational and research purposes only. Stock market predictions are based on historical data and should not be considered financial or investment advice.

---

## 👨‍💻 Author

**Dheeraj Malviya**

GitHub: https://github.com/DheerajDev-leper