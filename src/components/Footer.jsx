export default function Footer() {
  return (
    <footer className="mt-20 border-t border-gray-200 bg-white py-8 text-center dark:border-gray-700 dark:bg-gray-900">
      <p className="text-gray-600 dark:text-gray-400">
        © {new Date().getFullYear()} Arthur Cesar.
        Desenvolvido com React e Vite.
      </p>

      <a
        href="https://github.com/CarrieBungas"
        target="_blank"
        rel="noreferrer"
        className="mt-3 inline-block text-blue-600 hover:underline"
      >
        GitHub
      </a>
    </footer>
  )
}