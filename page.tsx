import axios from 'axios'
import SearchMovies from './components/SearchMovies'

async function getMovies() {

  try {

    const response = await axios.get(
      'https://www.omdbapi.com/?apikey=1f3e7df2&s=marvel'
    )

    return response.data.Search || []

  } catch (error) {

    console.log(error)

    return []
  }
}

export default async function Home() {

  const movies = await getMovies()

  return (

    <div className="min-h-screen bg-gray-900 text-white p-8">

      <h1 className="text-5xl font-bold text-center mb-10">

        🎬 Galería de Películas y Series

      </h1>

      <h2 className="text-3xl mb-6">
        Populares (SSR)
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {movies.map((movie: any) => (

          <div
            key={movie.imdbID}
            className="bg-gray-800 rounded-xl p-4 hover:scale-105 transition"
          >

            <img
              src={movie.Poster}
              alt={movie.Title}
              className="w-full h-80 object-cover rounded-lg"
            />

            <h3 className="mt-3 font-bold">
              {movie.Title}
            </h3>

            <p className="text-gray-400">
              {movie.Year}
            </p>

          </div>

        ))}

      </div>

      <div className="mt-16">

        <SearchMovies />

      </div>

    </div>
  )
}