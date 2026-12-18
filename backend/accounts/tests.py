from django.contrib.auth.models import User
from django.urls import reverse
from rest_framework import status
from rest_framework.test import APITestCase


class RegistrationTests(APITestCase):
    def test_registration_requires_email(self):
        response = self.client.post(
            '/api/v1/register/',
            {'username': 'new-user', 'password': 'secure-password'},
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('email', response.data)

    def test_registration_creates_user_with_password(self):
        response = self.client.post(
            '/api/v1/register/',
            {
                'username': 'new-user',
                'email': 'new-user@example.com',
                'password': 'secure-password',
            },
        )

        self.assertEqual(response.status_code, status.HTTP_201_CREATED)
        user = User.objects.get(username='new-user')
        self.assertTrue(user.check_password('secure-password'))

    def test_registration_rejects_duplicate_email(self):
        User.objects.create_user(
            username='existing',
            email='used@example.com',
            password='secure-password',
        )

        response = self.client.post(
            '/api/v1/register/',
            {
                'username': 'another-user',
                'email': 'used@example.com',
                'password': 'secure-password',
            },
        )

        self.assertEqual(response.status_code, status.HTTP_400_BAD_REQUEST)
        self.assertIn('email', response.data)
