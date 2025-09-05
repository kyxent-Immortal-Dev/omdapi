import React, { useState } from 'react';
import { Search, Calendar, Film } from 'lucide-react';

const App = () => {
  const [query, setQuery] = useState('');
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  //API key gratuita de http://www.omdbapi.com/
  const API_KEY = 'b9bd48a6'; // API key de demostración
  const BASE_URL = 'https://www.omdbapi.com/';

  const searchMovies = async (searchQuery) => {
    if (!searchQuery.trim()) {
      setError('Por favor ingresa un título de película');
      return;
    }

    setLoading(true);
    setError('');
    setHasSearched(true);

    try {
      const response = await fetch(`${BASE_URL}?apikey=${API_KEY}&s=${encodeURIComponent(searchQuery)}&type=movie`);
      const data = await response.json();

      if (data.Response === 'True') {
        setMovies(data.Search);
        setError('');
      } else {
        setMovies([]);
        setError(data.Error || 'No se encontraron películas');
      }
    } catch (err) {
      setError('Error al buscar películas. Verifica tu conexión a internet.');
      setMovies([]);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      searchMovies(query);
    }
  };

  return (
    <div className="min-h-screen bg-base-200">
      {/* Header */}
      <div className="bg-primary text-primary-content">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-2 flex items-center justify-center gap-3">
              <Film className="w-10 h-10" />
              Buscador de Películas
            </h1>
            <p className="text-lg opacity-90">
              Descubre información sobre tus películas favoritas
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search Section */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="join w-full">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Buscar películas... (ej: The Matrix, Avengers, Titanic)"
              className="input input-bordered join-item flex-1 text-lg"
              disabled={loading}
            />
            <button
              type="button"
              onClick={() => searchMovies(query)}
              disabled={loading || !query.trim()}
              className="btn btn-primary join-item px-8"
            >
              {loading ? (
                <span className="loading loading-spinner loading-sm"></span>
              ) : (
                <Search className="w-5 h-5" />
              )}
              {loading ? 'Buscando...' : 'Buscar'}
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="alert alert-error">
              <svg xmlns="http://www.w3.org/2000/svg" className="stroke-current shrink-0 h-6 w-6" fill="none" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>{error}</span>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <span className="loading loading-spinner loading-lg text-primary"></span>
            <p className="mt-4 text-lg">Buscando películas...</p>
          </div>
        )}

        {/* Results */}
        {!loading && hasSearched && movies.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">
                Resultados ({movies.length} películas encontradas)
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {movies.map((movie) => (
                <div key={movie.imdbID} className="card bg-base-100 shadow-xl hover:shadow-2xl transition-shadow duration-300">
                  <figure className="px-4 pt-4">
                    <img 
                      src={movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/300x450/374151/9CA3AF?text=Sin+Imagen'} 
                      alt={movie.Title}
                      className="rounded-xl h-64 w-full object-cover"
                      onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/300x450/374151/9CA3AF?text=Sin+Imagen';
                      }}
                    />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title text-lg font-bold">
                      <Film className="w-5 h-5 text-primary" />
                      {movie.Title}
                    </h2>
                    <div className="flex items-center gap-2 text-sm text-base-content opacity-70">
                      <Calendar className="w-4 h-4" />
                      <span>{movie.Year}</span>
                    </div>
                    <p className="text-sm text-base-content opacity-80 capitalize">
                      <strong>Tipo:</strong> {movie.Type}
                    </p>
                    <div className="card-actions justify-end mt-4">
                      <div className="badge badge-outline">{movie.Year}</div>
                      <div className="badge badge-primary">{movie.Type}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {!loading && !hasSearched && (
          <div className="text-center py-12">
            <Film className="w-24 h-24 text-base-content opacity-30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">¡Busca tu película favorita!</h3>
            <p className="text-base-content opacity-70 max-w-md mx-auto">
              Ingresa el título de una película en el campo de búsqueda para comenzar a explorar.
            </p>
          </div>
        )}

        {/* No Results State */}
        {!loading && hasSearched && movies.length === 0 && !error && (
          <div className="text-center py-12">
            <Search className="w-24 h-24 text-base-content opacity-30 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">No se encontraron resultados</h3>
            <p className="text-base-content opacity-70 max-w-md mx-auto">
              Intenta con un título diferente o verifica la ortografía.
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-base-300 mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-base-content opacity-70">
            Datos proporcionados por{' '}
            <a 
              href="http://www.omdbapi.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="link link-primary"
            >
              The Open Movie Database (OMDb) API
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;