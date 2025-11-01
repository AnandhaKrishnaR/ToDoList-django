from django.urls import path
from . import views

urlpatterns = [
    path('tasks/', views.getTasks),
    path('tasks/add/', views.addTask),
    path('tasks/delete/<str:pk>/', views.deleteTask),
]
