import Button from '../components/Button'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[75vh] max-w-6xl flex-col justify-center px-6 py-20">
      <p className="mb-4 font-semibold text-blue-600">
        OLÁ, SEJA BEM-VINDO AO MEU PORTFÓLIO
      </p>

      <h1 className="max-w-3xl text-5xl font-extrabold leading-tight text-gray-900 md:text-7xl dark:text-white">
        Olá, eu sou <span className="text-blue-600">Arthur Cesar.</span>
      </h1>

      <h2 className="mt-5 text-2xl font-semibold text-gray-600 dark:text-gray-300">
        Estudante de tecnologia e desenvolvedor em formação.
      </h2>

      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-600 dark:text-gray-400">
        Tenho interesse em programação, design e tecnologia.
        Gosto de aprender novas ferramentas e transformar
        ideias em experiências digitais.
      </p>

      <div className="mt-9 flex flex-wrap gap-4">
        <Link to="/projetos">
          <Button>Ver meus projetos</Button>
        </Link>

        <a
          href="https://github.com/CarrieBungas"
          target="_blank"
          rel="noreferrer"
          className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-800 transition hover:bg-gray-100 dark:border-gray-600 dark:text-white dark:hover:bg-gray-800"
        >
          Meu GitHub
        </a>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-5 sm:grid-cols-3">
        {['Python', 'Design', 'Tecnologia'].map((skill) => (
          <div
            key={skill}
            className="rounded-2xl border border-gray-200 bg-white p-6 text-center font-bold text-gray-800 shadow-sm dark:border-gray-700 dark:bg-gray-800 dark:text-white"
          >
            {skill}
          </div>
        ))}
      </div>
    </main>
  )
}