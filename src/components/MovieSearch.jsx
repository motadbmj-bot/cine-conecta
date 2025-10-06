import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Search, Filter, Loader2 } from 'lucide-react'
import MovieCard from './MovieCard.jsx'
import { searchMovies, getPopularMovies, getGenres, getMoviesByGenre } from '@/lib/tmdb.js'

const MovieSearch = ({ onMovieSelect }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [movies, setMovies] = useState([])
  const [genres, setGenres] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')
  const [loading, setLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // Load genres on component mount
  useEffect(() => {
    const loadGenres = async () => {
      try {
        const genresData = await getGenres()
        setGenres(genresData.genres || [])
      } catch (error) {
        console.error('Erro ao carregar gêneros:', error)
      }
    }
    
    loadGenres()
    loadPopularMovies() // Load popular movies by default
  }, [])

  const loadPopularMovies = async (page = 1) => {
    setLoading(true)
    try {
      const data = await getPopularMovies(page)
      setMovies(data.results || [])
      setTotalPages(data.total_pages || 1)
      setCurrentPage(page)
    } catch (error) {
      console.error('Erro ao carregar filmes populares:', error)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = async (page = 1) => {
    if (!searchQuery.trim()) {
      loadPopularMovies(page)
      return
    }

    setLoading(true)
    try {
      const data = await searchMovies(searchQuery, page)
      setMovies(data.results || [])
      setTotalPages(data.total_pages || 1)
      setCurrentPage(page)
    } catch (error) {
      console.error('Erro na busca:', error)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const handleGenreFilter = async (genreId, page = 1) => {
    if (!genreId) {
      loadPopularMovies(page)
      return
    }

    setLoading(true)
    try {
      const data = await getMoviesByGenre(genreId, page)
      setMovies(data.results || [])
      setTotalPages(data.total_pages || 1)
      setCurrentPage(page)
      setSelectedGenre(genreId)
    } catch (error) {
      console.error('Erro ao filtrar por gênero:', error)
      setMovies([])
    } finally {
      setLoading(false)
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      const nextPage = currentPage + 1
      if (searchQuery.trim()) {
        handleSearch(nextPage)
      } else if (selectedGenre) {
        handleGenreFilter(selectedGenre, nextPage)
      } else {
        loadPopularMovies(nextPage)
      }
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 1) {
      const prevPage = currentPage - 1
      if (searchQuery.trim()) {
        handleSearch(prevPage)
      } else if (selectedGenre) {
        handleGenreFilter(selectedGenre, prevPage)
      } else {
        loadPopularMovies(prevPage)
      }
    }
  }

  return (
    <div className="w-full max-w-6xl mx-auto p-4">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="flex items-center">
            <Search className="w-6 h-6 mr-2" />
            Buscar Filmes
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Search Input */}
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Digite o nome do filme..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            />
            <Button 
              onClick={() => handleSearch()}
              className="bg-pink-500 hover:bg-pink-600 text-white px-6"
            >
              <Search className="w-4 h-4" />
            </Button>
          </div>

          {/* Genre Filter */}
          <div className="flex items-center gap-2 flex-wrap">
            <Filter className="w-4 h-4 text-gray-500" />
            <span className="text-sm text-gray-600">Filtrar por gênero:</span>
            <select
              value={selectedGenre}
              onChange={(e) => {
                const genreId = e.target.value
                setSelectedGenre(genreId)
                setSearchQuery('') // Clear search when filtering by genre
                handleGenreFilter(genreId)
              }}
              className="p-2 border border-gray-300 rounded focus:ring-2 focus:ring-pink-500 focus:border-transparent"
            >
              <option value="">Todos os gêneros</option>
              {genres.map((genre) => (
                <option key={genre.id} value={genre.id}>
                  {genre.name}
                </option>
              ))}
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Loading State */}
      {loading && (
        <div className="flex justify-center items-center py-8">
          <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
          <span className="ml-2 text-gray-600">Carregando filmes...</span>
        </div>
      )}

      {/* Movies Grid */}
      {!loading && movies.length > 0 && (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-6">
            {movies.map((movie) => (
              <MovieCard
                key={movie.id}
                movie={movie}
                compact={true}
                showVoteButtons={false}
                onLike={onMovieSelect}
              />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-4">
              <Button
                variant="outline"
                onClick={handlePrevPage}
                disabled={currentPage === 1}
              >
                Anterior
              </Button>
              <span className="text-sm text-gray-600">
                Página {currentPage} de {totalPages}
              </span>
              <Button
                variant="outline"
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
              >
                Próxima
              </Button>
            </div>
          )}
        </>
      )}

      {/* No Results */}
      {!loading && movies.length === 0 && searchQuery && (
        <div className="text-center py-8">
          <p className="text-gray-600">Nenhum filme encontrado para "{searchQuery}"</p>
          <Button
            variant="outline"
            onClick={() => {
              setSearchQuery('')
              loadPopularMovies()
            }}
            className="mt-4"
          >
            Ver filmes populares
          </Button>
        </div>
      )}
    </div>
  )
}

export default MovieSearch

