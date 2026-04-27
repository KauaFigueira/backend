from rest_framework import serializers
from .models import *


class JogoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Jogo
        fields = ['id', 'title', 'content']

class FavoritoSerializer(serializers.ModelSerializer):
    class Meta:
        model = Favorito
        fields = ['id', 'nome', 'preco']