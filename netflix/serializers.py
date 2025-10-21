from rest_framework import serializers
from .models import Movie, Favorite


class MovieSerializer(serializers.ModelSerializer):
    uploaded_by = serializers.ReadOnlyField(source='uploaded_by.username')

    class Meta:
        model = Movie
        fields = ['id', 'title', 'description', 'poster', 'created_at', 'uploaded_by']


class FavoriteSerializer(serializers.ModelSerializer):
    movie = MovieSerializer(read_only=True)

    class Meta:
        model = Favorite
        fields = ['id', 'user', 'movie', 'created_at']
