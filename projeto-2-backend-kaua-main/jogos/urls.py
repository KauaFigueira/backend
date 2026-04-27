from django.urls import path

from . import views

urlpatterns = [
    path('jogos/<int:jogo_id>/', views.api_jogo),
    path('jogos/busca/<str:nome_jogo>/', views.api_busca),
    path('favoritos/', views.favoritos),
    path('favoritos/<int:favorito_id>/', views.deletar_favorito),
]