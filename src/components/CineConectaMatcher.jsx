import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Heart, X, RotateCcw, Users, Sparkles } from 'lucide-react'
import MovieCard from './MovieCard.jsx'
import { getPopularMovies, formatMovieData } from '@/lib/tmdb.js'

const MovieMatcher = ({ onBack }) => {
  const [movies, setMovies] = useState([])
  const [currentMovieIndex, setCurrentMovieIndex] = useState(0)
  const [userVotes, setUserVotes] = useState({})
  const [partnerVotes, setPartnerVotes] = useState({})
  const [matches, setMatches] = useState([])
  const [loading, setLoading] = useState(true)
  const [currentUser, setCurrentUser] = useState('user1') // Simular usuário atual

  useEffect(() => {
    loadMovies()
  }, [])

  const loadMovies = async () => {
    try {
      setLoading(true)
      const data = await getPopularMovies(1)
      const formattedMovies = data.results.map(formatMovieData).slice(0, 20) // Limitar a 20 filmes para demo
      setMovies(formattedMovies)
      
      // Simular alguns votos do parceiro para demonstração
      const simulatedPartnerVotes = {}
      formattedMovies.slice(0, 10).forEach((movie, index) => {
        simulatedPartnerVotes[movie.id] = Math.random() > 0.5 ? 'like' : 'dislike'
      })
      setPartnerVotes(simulatedPartnerVotes)
      
    } catch (error) {
      console.error('Erro ao carregar filmes:', error)
      // Usar dados mock se a API falhar
      setMovies(mockMovies)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = (movieId, vote) => {
    const newUserVotes = { ...userVotes, [movieId]: vote }
    setUserVotes(newUserVotes)

    // Verificar se há match
    if (partnerVotes[movieId] === 'like' && vote === 'like') {
      const movie = movies.find(m => m.id === movieId)
      if (movie && !matches.find(m => m.id === movieId)) {
        setMatches([...matches, movie])
      }
    }

    // Avançar para o próximo filme
    if (currentMovieIndex < movies.length - 1) {
      setCurrentMovieIndex(currentMovieIndex + 1)
    }
  }

  const resetVoting = () => {
    setCurrentMovieIndex(0)
    setUserVotes({})
    setMatches([])
  }

  const switchUser = () => {
    setCurrentUser(currentUser === 'user1' ? 'user2' : 'user1')
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-pink-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Carregando filmes...</p>
        </div>
      </div>
    )
  }

  const currentMovie = movies[currentMovieIndex]
  const hasFinished = currentMovieIndex >= movies.length

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <Button variant="outline" onClick={onBack}>
            ← Voltar
          </Button>
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-800">Cine Conecta</h1>
            <p className="text-sm text-gray-600">
              Usuário atual: {currentUser === 'user1' ? 'Pessoa 1' : 'Pessoa 2'}
            </p>
          </div>
          <Button variant="outline" onClick={switchUser}>
            <Users className="w-4 h-4 mr-2" />
            Trocar
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-pink-500">{matches.length}</div>
              <div className="text-sm text-gray-600">Matches</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-blue-500">{Object.keys(userVotes).length}</div>
              <div className="text-sm text-gray-600">Seus Votos</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-4 text-center">
              <div className="text-2xl font-bold text-purple-500">{currentMovieIndex + 1}/{movies.length}</div>
              <div className="text-sm text-gray-600">Progresso</div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        {!hasFinished && currentMovie ? (
          <div className="flex justify-center mb-6">
            <MovieCard
              movie={currentMovie}
              onLike={(movie) => handleVote(movie.id, 'like')}
              onDislike={(movie) => handleVote(movie.id, 'dislike')}
              showVoteButtons={true}
            />
          </div>
        ) : (
          <Card className="text-center p-8">
            <CardHeader>
              <Sparkles className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
              <CardTitle className="text-2xl">Votação Concluída!</CardTitle>
              <CardDescription>
                Vocês terminaram de votar em todos os filmes disponíveis.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={resetVoting} className="bg-pink-500 hover:bg-pink-600 text-white">
                <RotateCcw className="w-4 h-4 mr-2" />
                Votar Novamente
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Matches Section */}
        {matches.length > 0 && (
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Heart className="w-6 h-6 text-pink-500 mr-2" />
                Seus Matches ({matches.length})
              </CardTitle>
              <CardDescription>
                Filmes que vocês dois querem assistir!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {matches.map((movie) => (
                  <MovieCard
                    key={movie.id}
                    movie={movie}
                    compact={true}
                    showVoteButtons={false}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

// Mock data para fallback
const mockMovies = [
  {
    id: 1,
    title: "Filme de Exemplo 1",
    overview: "Uma comédia romântica sobre um casal que se conhece em circunstâncias inusitadas.",
    release_date: "2024-01-15",
    vote_average: 7.5,
    poster_path: null
  },
  {
    id: 2,
    title: "Filme de Exemplo 2",
    overview: "Um drama emocionante sobre relacionamentos e segundas chances.",
    release_date: "2024-02-20",
    vote_average: 8.2,
    poster_path: null
  }
].map(formatMovieData)

export default CineConectaMatcher

