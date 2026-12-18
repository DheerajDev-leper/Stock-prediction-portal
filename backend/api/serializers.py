from rest_framework import serializers
import re



class StockPredictionSerializer(serializers.Serializer):
    ticker = serializers.CharField(max_length=20, trim_whitespace=True)

    def validate_ticker(self, value):
        value = value.upper()
        if not re.fullmatch(r"[A-Z0-9.^=-]+", value):
            raise serializers.ValidationError(
                "Ticker must contain only letters, numbers, dots, carets, equals signs, or hyphens."
            )
        return value