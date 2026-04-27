from rest_framework.decorators import api_view
from rest_framework.response import Response
from django.http import Http404
from .models import *
from .serializers import *
from django.http import JsonResponse
import requests

@api_view(['GET', 'PUT'])
def api_jogo(request, jogo_id):
    try:
        jogo = Jogo.objects.get(id=jogo_id)
    except Jogo.DoesNotExist:
        raise Http404()
    serialized_jogo = JogoSerializer(jogo)
    return Response(serialized_jogo.data)

@api_view(['GET'])
def api_busca(request, nome_jogo):
    url = "https://games-details.p.rapidapi.com/search"

    querystring = {"sugg": nome_jogo}

    headers = {
        "x-rapidapi-key": "a0f472fdd1msh1f7d9b6e0b4d285p1fba49jsn9bbee42c24a4",
        "x-rapidapi-host": "games-details.p.rapidapi.com"
    }

    response = requests.get(url, headers=headers, params=querystring)

    if response.status_code != 200:
        return JsonResponse({"erro": "Erro ao buscar dados externos."}, status=502)

    try:
        resultados = response.json()['data']['search']
    except (KeyError, TypeError):
        return JsonResponse({"erro": "Formato inesperado da resposta da API externa."}, status=502)

    detalhes_jogos = []

    for jogo in resultados:
        d = {}
        d['name'] = jogo['name']
        d['price'] = jogo['price']
        detalhes_jogos.append(d)

    return JsonResponse({'data': detalhes_jogos})

@api_view(['GET','POST'])
def favoritos(request):
    if request.method == 'GET':
        favoritos = Favorito.objects.all()
        serializer = FavoritoSerializer(favoritos, many=True)
        return Response(serializer.data)
    
    if request.method == 'POST':
        nome = request.data.get("nome")
        preco = request.data.get("preco")

        if not nome or preco is None:
            return Response({"erro": "Nome e preço são obrigatórios."}, status=400)
        
        if Favorito.objects.filter(nome=nome, preco=preco).exists():
            return Response({"mensagem": "Jogo já está nos favoritos."}, status=200)

        serializer = FavoritoSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=201)
        return Response(serializer.errors, status=400)

@api_view(['DELETE'])
def deletar_favorito(request, favorito_id):
    try:
        favorito = Favorito.objects.get(id=favorito_id)
        favorito.delete()
        return Response(status=204)
    except Favorito.DoesNotExist:
        return Response({"erro": "Favorito não encontrado."}, status=404)