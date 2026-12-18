from rest_framework.views import APIView
from .serializers import StockPredictionSerializer
from rest_framework import status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
import yfinance as yf
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt
from datetime import datetime
from django.conf import settings
from .utils import save_plot
from sklearn.preprocessing import MinMaxScaler
from sklearn.metrics import mean_squared_error, r2_score
import logging


logger = logging.getLogger(__name__)


_prediction_model = None


def get_prediction_model():
    global _prediction_model
    if _prediction_model is None:
        from keras.models import load_model

        model_path = settings.BASE_DIR / 'stock_prediction_model.keras'
        _prediction_model = load_model(model_path)
    return _prediction_model


def get_close_prices(download):
    if isinstance(download.columns, pd.MultiIndex):
        close = download['Close'].dropna().iloc[:, 0]
    elif 'Close' in download.columns:
        close = download['Close'].dropna()
    else:
        return None
    return pd.DataFrame({'Close': close.astype(float).to_numpy()})



class TickerSearchAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        query = request.query_params.get('q', '').strip()
        if len(query) < 2:
            return Response({'results': []})

        try:
            search = yf.Search(query, max_results=8)
            results = [
                {
                    'symbol': quote.get('symbol'),
                    'name': quote.get('shortname') or quote.get('longname') or '',
                }
                for quote in search.quotes
                if quote.get('symbol') and quote.get('quoteType') == 'EQUITY'
            ]
            return Response({'results': results})
        except Exception as e:
            return Response({'results': [], 'error': str(e)},
                             status=status.HTTP_502_BAD_GATEWAY)


class StockPredictionAPIView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        serializer = StockPredictionSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        ticker = serializer.validated_data['ticker']

        try:
            now = datetime.now()
            start = datetime(now.year - 10, now.month, now.day)
            download = yf.download(ticker, start=start, end=now, progress=False)
        except Exception:
            return Response(
                {'error': 'Unable to retrieve market data.'},
                status=status.HTTP_502_BAD_GATEWAY,
            )

        df = get_close_prices(download)
        if df is None or len(df) < 300:
            return Response(
                {'error': 'Not enough historical data found for the given ticker.'},
                status=status.HTTP_404_NOT_FOUND,
            )

        try:
            plt.switch_backend('AGG')
            plt.figure(figsize=(12, 5))
            plt.plot(df['Close'], label='Closing Price')
            plt.title(f'Closing price of {ticker}')
            plt.xlabel('Days')
            plt.ylabel('Price')
            plt.legend()
            plot_img = save_plot(ticker, 'plot')

            ma100 = df['Close'].rolling(100).mean()
            plt.figure(figsize=(12, 5))
            plt.plot(df['Close'], label='Closing Price')
            plt.plot(ma100, 'r', label='100 DMA')
            plt.title(f'100 Days Moving Average of {ticker}')
            plt.xlabel('Days')
            plt.ylabel('Price')
            plt.legend()
            plot_100_dma = save_plot(ticker, '100_dma')

            ma200 = df['Close'].rolling(200).mean()
            plt.figure(figsize=(12, 5))
            plt.plot(df['Close'], label='Closing Price')
            plt.plot(ma100, 'r', label='100 DMA')
            plt.plot(ma200, 'g', label='200 DMA')
            plt.title(f'200 Days Moving Average of {ticker}')
            plt.xlabel('Days')
            plt.ylabel('Price')
            plt.legend()
            plot_200_dma = save_plot(ticker, '200_dma')

            training_size = int(len(df) * 0.7)
            data_training = df.iloc[:training_size][['Close']]
            data_testing = df.iloc[training_size:][['Close']]

            scaler = MinMaxScaler(feature_range=(0, 1))
            scaler.fit(data_training)

            model = get_prediction_model()
            past_100_days = data_training.tail(100)
            final_df = pd.concat([past_100_days, data_testing], ignore_index=True)
            input_data = scaler.transform(final_df)

            if input_data.shape[0] <= 100:
                return Response(
                    {'error': 'Not enough testing data for prediction.'},
                    status=status.HTTP_422_UNPROCESSABLE_ENTITY,
                )

            x_test = np.array([
                input_data[index - 100:index]
                for index in range(100, input_data.shape[0])
            ])
            y_test = np.array([
                input_data[index, 0]
                for index in range(100, input_data.shape[0])
            ])

            y_predicted = model.predict(x_test, verbose=0)
            y_predicted = scaler.inverse_transform(
                y_predicted.reshape(-1, 1)
            ).flatten()
            y_test = scaler.inverse_transform(
                y_test.reshape(-1, 1)
            ).flatten()

            plt.figure(figsize=(12, 5))
            plt.plot(y_test, 'b', label='Original Price')
            plt.plot(y_predicted, 'r', label='Predicted Price')
            plt.title(f'Final Prediction for {ticker}')
            plt.xlabel('Days')
            plt.ylabel('Price')
            plt.legend()
            plot_prediction = save_plot(ticker, 'final_prediction')

            mse = mean_squared_error(y_test, y_predicted)
            rmse = np.sqrt(mse)
            r2 = r2_score(y_test, y_predicted)

            return Response({
                'status': 'success',
                'plot_img': plot_img,
                'plot_100_dma': plot_100_dma,
                'plot_200_dma': plot_200_dma,
                'plot_prediction': plot_prediction,
                'mse': mse,
                'rmse': rmse,
                'r2': r2,
            })
        except Exception:
            logger.exception("Prediction failed for ticker %s", ticker)
            plt.close('all')
            return Response(
                {'error': 'The prediction service is temporarily unavailable.'},
                status=status.HTTP_503_SERVICE_UNAVAILABLE,
            )