'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'

interface Props {
  imdbID: string
  onClose: () => void
}

export default function MovieDetail({ imdbID, onClose }: Props) {

  const [movie, setMovie] = useState<any>(null)

  useEffect(() => {

    const fetchMovie = async () => {

      const response = await axios.get(
        `https://www.omdbapi.com/?apikey=1f3e7df2&i=${imdbID}`
      )

      setMovie(response.data)
    }

    fetchMovie()

  }, [imdbID])

  if (!movie) return null

  return (

    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-6">

      <div className="bg-white text-black max-w-2xl w-full rounded-2xl p-6 relative">

        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-xl"
        >
          ✖
        </button>

        <div className="grid md:grid-cols-2 gap-6">

          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full rounded-xl"
          />

          <div>

            <h2 className="text-3xl font-bold mb-4">

              {movie.Title}

            </h2>

            <p><strong>Año:</strong> {movie.Year}</p>

            <p><strong>Género:</strong> {movie.Genre}</p>

            <p><strong>Director:</strong> {movie.Director}</p>

            <p><strong>Actores:</strong> {movie.Actors}</p>

            <p className="mt-4">
              {movie.Plot}
            </p>

          </div>

        </div>

      </div>

    </div>
  )
}