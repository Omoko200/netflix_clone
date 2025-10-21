from django.views import View
from django.http import JsonResponse
from .models import Movie

class MovieListView(View):
    def get(self, request):
        movies = list(Movie.objects.values())  # convert queryset to list of dicts
        return JsonResponse(movies, safe=False)



# from django.shortcuts import render
# from rest_framework import viewsets, permissions, status
# from rest_framework.decorators import action
# from rest_framework.response import Response
# from .models import Movie, Favorite
# from .serializers import MovieSerializer, FavoriteSerializer


# class MovieViewSet(viewsets.ModelViewSet):
#     queryset = Movie.objects.all().order_by('-created_at')
#     serializer_class = MovieSerializer
#     permission_classes = [permissions.IsAuthenticatedOrReadOnly]

#     def perform_create(self, serializer):
#         serializer.save(uploaded_by=self.request.user)

#     def get_serializer_context(self):
#         context = super().get_serializer_context()
#         context.update({'request': self.request})
#         return context

#     @action(detail=True, methods=['post'], permission_classes=[permissions.IsAuthenticated])
#     def toggle_favorite(self, request, pk=None):
#         movie = self.get_object()
#         fav, created = Favorite.objects.get_or_create(user=request.user, movie=movie)
#         if not created:
#             fav.delete()  # ✅ properly indented
#             return Response({'status': 'removed'}, status=status.HTTP_200_OK)
#         return Response({'status': 'added'}, status=status.HTTP_201_CREATED)

# Create your views here.
