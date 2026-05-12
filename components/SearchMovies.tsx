'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import MovieDetail from './MovieDetail'

export default function SearchMovies() {

  const [search, setSearch] = useState('')
  const [movies, setMovies] = useState<any[]>([])
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {

    if (search.trim().length < 3) {
      setMovies([])
      return
    }

    const delayDebounce = setTimeout(() => {

      fetchMovies()

    }, 500)

    return () => clearTimeout(delayDebounce)

  }, [search])

  const fetchMovies = async () => {

    try {

      setLoading(true)

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=1f3e7df2&s=${search}`
      )

      console.log(response.data)

      if (response.data.Search) {

        setMovies(response.data.Search)

      } else {

        setMovies([])
      }

    } catch (error) {

      console.log(error)
      setMovies([])

    } finally {

      setLoading(false)
    }
  }

  return (

    <div>

      <h2 className="text-3xl mb-5 font-bold text-yellow-400">

        🔎 Búsqueda en Tiempo Real (CSR)

      </h2>

      <input
        type="text"
        placeholder="Buscar película o serie..."
        className="w-full p-4 rounded-xl bg-white text-black border-2 border-yellow-400 shadow-lg focus:outline-none focus:ring-4 focus:ring-yellow-500 placeholder-gray-500"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {loading && (

        <p className="text-blue-400 mt-4">
          Buscando películas...
        </p>

      )}

      {!loading && movies.length === 0 && search.length >= 3 && (

        <p className="text-red-400 mt-4">
          No se encontraron resultados.
        </p>

      )}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-8">

        {movies.map((movie) => (

          <div
            key={movie.imdbID}
            onClick={() => setSelectedMovie(movie.imdbID)}
            className="bg-gray-800 rounded-xl p-4 cursor-pointer hover:scale-105 hover:bg-gray-700 transition duration-300 shadow-lg"
          >

            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-80 object-cover rounded-lg"
            />

            <h3 className="mt-3 font-bold text-lg">
              {movie.Title}
            </h3>

            <p className="text-gray-400">
              {movie.Year}
            </p>

          </div>

        ))}

      </div>

      {selectedMovie && (

        <MovieDetail
          imdbID={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />

      )}

    </div>
  )
}