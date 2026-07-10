from rest_framework import viewsets
from .models import TodoList
from .serializers import TodoListSerializer
from rest_framework.decorators import action

class TodoListViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = TodoList.objects.all()
    serializer_class = TodoListSerializer