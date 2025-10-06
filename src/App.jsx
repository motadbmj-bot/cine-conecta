import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Heart, Film, Users, Search, Star } from 'lucide-react'
import CineConectaMatcher from './components/CineConectaMatcher.jsx'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center mb-4">
          <Heart className="text-pink-500 w-12 h-12 mr-2" />
          <Film className="text-purple-500 w-12 h-12" />
        </div>
        <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
          Cine Conecta
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl">
          O aplicativo perfeito para casais decidirem qual filme assistir juntos! 
          Descubram filmes que vocês dois vão amar.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8 max-w-4xl w-full">
        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="text-center">
            <Users className="w-8 h-8 text-blue-500 mx-auto mb-2" />
            <CardTitle>Para Casais</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Criado especialmente para casais que querem encontrar filmes que ambos gostem
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="text-center">
            <Search className="w-8 h-8 text-green-500 mx-auto mb-2" />
            <CardTitle>Busca Inteligente</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Sugestões personalizadas baseadas nas preferências de vocês dois
            </CardDescription>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow">
          <CardHeader className="text-center">
            <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
            <CardTitle>Match Perfeito</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription>
              Sistema de votação para encontrar filmes que vocês dois querem assistir
            </CardDescription>
          </CardContent>
        </Card>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          size="lg" 
          className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3"
          onClick={() => setCurrentView('login')}
        >
          Começar Agora
        </Button>
        <Button 
          size="lg" 
          variant="outline" 
          className="border-purple-500 text-purple-500 hover:bg-purple-50 px-8 py-3"
          onClick={() => setCurrentView('about')}
        >
          Saiba Mais
        </Button>
      </div>
    </div>
  )

  const renderLogin = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="flex items-center justify-center mb-4">
            <Heart className="text-pink-500 w-8 h-8 mr-2" />
            <Film className="text-purple-500 w-8 h-8" />
          </div>
          <CardTitle className="text-2xl">Entrar no Cine Conecta</CardTitle>
          <CardDescription>
            Entre para encontrar filmes perfeitos para vocês dois
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Email</label>
            <input 
              type="email" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder="seu@email.com"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Senha</label>
            <input 
              type="password" 
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
              placeholder="••••••••"
            />
          </div>
          <Button 
            className="w-full bg-pink-500 hover:bg-pink-600 text-white py-3"
            onClick={() => {
              setIsLoggedIn(true)
              setCurrentView('dashboard')
            }}
          >
            Entrar
          </Button>
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Não tem conta? 
              <button className="text-pink-500 hover:underline ml-1">
                Cadastre-se
              </button>
            </p>
          </div>
          <Button 
            variant="outline" 
            className="w-full"
            onClick={() => setCurrentView('home')}
          >
            Voltar
          </Button>
        </CardContent>
      </Card>
    </div>
  )

  const renderDashboard = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Bem-vindos ao Cine Conecta!</h1>
            <p className="text-gray-600">Escolham uma opção para começar</p>
          </div>
          <Button 
            variant="outline"
            onClick={() => {
              setIsLoggedIn(false)
              setCurrentView('home')
            }}
          >
            Sair
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentView('matcher')}>
            <CardHeader className="text-center">
              <Heart className="w-12 h-12 text-pink-500 mx-auto mb-4" />
              <CardTitle className="text-xl">Encontrar Matches</CardTitle>
              <CardDescription>
                Votem em filmes juntos e descubram seus matches perfeitos
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button className="bg-pink-500 hover:bg-pink-600 text-white">
                Começar a Votar
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setCurrentView('search')}>
            <CardHeader className="text-center">
              <Search className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <CardTitle className="text-xl">Buscar Filmes</CardTitle>
              <CardDescription>
                Procurem por filmes específicos ou explorem por gênero
              </CardDescription>
            </CardHeader>
            <CardContent className="text-center">
              <Button variant="outline" className="border-green-500 text-green-500 hover:bg-green-50">
                Buscar Agora
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )

  const renderAbout = () => (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto py-8">
        <Button 
          variant="outline" 
          className="mb-6"
          onClick={() => setCurrentView('home')}
        >
          ← Voltar
        </Button>
        
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            Como Funciona o Cine Conecta
          </h1>
          <p className="text-xl text-gray-600">
            Encontrar o filme perfeito para assistir em casal nunca foi tão fácil!
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Users className="w-6 h-6 text-blue-500 mr-2" />
                1. Criem Perfis
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Cada pessoa do casal cria seu perfil e define suas preferências de filmes: gêneros favoritos, atores preferidos, e muito mais.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="w-6 h-6 text-green-500 mr-2" />
                2. Recebam Sugestões
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Nosso algoritmo inteligente combina as preferências de vocês dois e sugere filmes que ambos podem gostar.</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-6 h-6 text-pink-500 mr-2" />
                3. Votem Juntos
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Cada pessoa vota "sim" ou "não" nos filmes sugeridos. Quando ambos votam "sim", é um match!</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Film className="w-6 h-6 text-purple-500 mr-2" />
                4. Assistam e Curtam
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p>Encontrem onde assistir o filme escolhido e aproveitem uma noite perfeita de cinema em casa!</p>
            </CardContent>
          </Card>
        </div>

        <div className="text-center">
          <Button 
            size="lg" 
            className="bg-pink-500 hover:bg-pink-600 text-white px-8 py-3"
            onClick={() => setCurrentView('login')}
          >
            Começar Agora
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <div className="App">
      {currentView === 'home' && renderHome()}
      {currentView === 'login' && renderLogin()}
      {currentView === 'about' && renderAbout()}
      {currentView === 'dashboard' && isLoggedIn && renderDashboard()}
      {currentView === 'matcher' && isLoggedIn && (        <CineConectaMatcher onBack={() => setCurrentView("dashboard")} />      )}
      {currentView === 'search' && isLoggedIn && (
        <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50">
          <div className="p-4">
            <Button 
              variant="outline" 
              className="mb-4"
              onClick={() => setCurrentView('dashboard')}
            >
              ← Voltar ao Dashboard
            </Button>
          </div>
          <MovieSearch />
        </div>
      )}
    </div>
  )
}

export default App

