from unittest.mock import patch

import pandas as pd
from django.contrib.auth.models import User
from rest_framework import status
from rest_framework.test import APITestCase


class PredictionApiTests(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user(
            username='tester',
            password='secure-password',
        )
        response = self.client.post(
            '/api/v1/token/',
            {'username': 'tester', 'password': 'secure-password'},
        )
        self.access_token = response.data['access']
        self.client.credentials(
            HTTP_AUTHORIZATION=f'Bearer {self.access_token}'
        )

    def test_prediction_requires_authentication(self):
        self.client.credentials()
        response = self.client.post(
            '/api/v1/predict/',
            {'ticker': 'AAPL'},
        )

        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)

    def test_prediction_rejects_invalid_ticker(self):
        response = self.client.post(
            '/api/v1/predict/',
            {'ticker': '../../bad'},
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('ticker', response.data)

    @patch('api.views.yf.download')
    def test_prediction_returns_not_found_for_empty_market_data(self, download):
        download.return_value = pd.DataFrame()

        response = self.client.post(
            '/api/v1/predict/',
            {'ticker': 'AAPL'},
        )

        self.assertEqual(response.status_code, status.HTTP_404_NOT_FOUND)
        self.assertIn('error', response.data)

    @patch('api.views.yf.download')
    def test_prediction_handles_market_data_failure(self, download):
        download.side_effect = Exception('provider unavailable')

        response = self.client.post(
            '/api/v1/predict/',
            {'ticker': 'AAPL'},
        )

        self.assertEqual(response.status_code, status.HTTP_502_BAD_GATEWAY)
        self.assertIn('error', response.data)
