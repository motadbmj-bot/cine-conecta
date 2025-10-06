import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card.jsx'
import { Button } from '@/components/ui/button.jsx'
import { Heart, X, Star, Calendar, Clock } from 'lucide-react'
import { getImageUrl } from '@/lib/tmdb.js'

const MovieCard = ({ movie, onLike, onDislike, showVoteButtons = true, compact = false }) => {
  const posterUrl = getImageUrl(movie.poster_path);
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : 'N/A';

  if (compact) {
    return (
      <Card className="w-full max-w-sm hover:shadow-lg transition-shadow">
        <div className="relative">
          {posterUrl ? (
            <img 
              src={posterUrl} 
              alt={movie.title}
              className="w-full h-64 object-cover rounded-t-lg"
            />
          ) : (
            <div className="w-full h-64 bg-gray-200 rounded-t-lg flex items-center justify-center">
              <span className="text-gray-500">Sem imagem</span>
            </div>
          )}
          <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded flex items-center">
            <Star className="w-4 h-4 text-yellow-400 mr-1" />
            <span className="text-sm">{rating}</span>
          </div>
        </div>
        <CardHeader className="pb-2">
          <CardTitle className="text-lg line-clamp-2">{movie.title}</CardTitle>
          <CardDescription className="flex items-center text-sm">
            <Calendar className="w-4 h-4 mr-1" />
            {releaseYear}
          </CardDescription>
        </CardHeader>
        {movie.overview && (
          <CardContent className="pt-0">
            <p className="text-sm text-gray-600 line-clamp-3">{movie.overview}</p>
          </CardContent>
        )}
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-md mx-auto hover:shadow-xl transition-all duration-300">
      <div className="relative">
        {posterUrl ? (
          <img 
            src={posterUrl} 
            alt={movie.title}
            className="w-full h-96 object-cover rounded-t-lg"
          />
        ) : (
          <div className="w-full h-96 bg-gray-200 rounded-t-lg flex items-center justify-center">
            <span className="text-gray-500 text-lg">Sem imagem disponível</span>
          </div>
        )}
        <div className="absolute top-4 right-4 bg-black bg-opacity-70 text-white px-3 py-1 rounded-full flex items-center">
          <Star className="w-4 h-4 text-yellow-400 mr-1" />
          <span className="font-semibold">{rating}</span>
        </div>
      </div>
      
      <CardHeader>
        <CardTitle className="text-xl">{movie.title}</CardTitle>
        <CardDescription className="flex items-center justify-between">
          <span className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {releaseYear}
          </span>
          {movie.runtime && (
            <span className="flex items-center">
              <Clock className="w-4 h-4 mr-1" />
              {movie.runtime} min
            </span>
          )}
        </CardDescription>
      </CardHeader>
      
      {movie.overview && (
        <CardContent className="pb-4">
          <p className="text-gray-600 line-clamp-4">{movie.overview}</p>
        </CardContent>
      )}
      
      {showVoteButtons && (
        <CardContent className="pt-0">
          <div className="flex gap-4 justify-center">
            <Button
              variant="outline"
              size="lg"
              className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300"
              onClick={() => onDislike && onDislike(movie)}
            >
              <X className="w-5 h-5 mr-2" />
              Não Gostei
            </Button>
            <Button
              size="lg"
              className="flex-1 bg-pink-500 hover:bg-pink-600 text-white"
              onClick={() => onLike && onLike(movie)}
            >
              <Heart className="w-5 h-5 mr-2" />
              Gostei
            </Button>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default MovieCard;

