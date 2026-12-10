import { useEffect, useState } from 'react'
import Card from '../components/Card'
import { getProjects } from '../services/api'

export default function Projetos() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadProjects() {
      try {
        setLoading(true)
        setError('')

        const data = await getProjects()
        setProjects(data)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadProjects()
  }, [])

  return (
    <main className="mx-auto min-h-[70vh] max-w-6xl px-6 py-20">
      <p className="mb-3 font-semibold text-blue-600">
        MEU TRABALHO
      </p>

      <h1 className="mb-4 text-4xl font-bold text-gray-900 dark:text-white">
        Meus Projetos
      </h1>

      <p className="mb-10 text-gray-600 dark:text-gray-400">
        Estes são alguns dos meus repositórios públicos
        disponíveis no GitHub.
      </p>

      {loading && (
        <p className="text-blue-600">
          Carregando projetos...
        </p>
      )}

      {error && (
        <div className="rounded-xl bg-red-100 p-5 text-red-700">
          <p>{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-3 font-bold underline"
          >
            Tentar novamente
          </button>
        </div>
      )}

      {!loading && !error && projects.length === 0 && (
        <p className="rounded-xl bg-gray-100 p-6 text-gray-700 dark:bg-gray-800 dark:text-gray-300">
          Nenhum projeto encontrado. Volte em breve!
        </p>
      )}

      {!loading && !error && projects.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card
              key={project.id}
              title={project.name}
              description={
                project.description ||
                'Projeto desenvolvido e disponibilizado no GitHub.'
              }
              link={project.html_url}
            />
          ))}
        </div>
      )}
    </main>
  )
}