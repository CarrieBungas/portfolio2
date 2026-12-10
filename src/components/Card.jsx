export default function Card({ title, description, link }) {
  return (
    <article className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800">
      <h3 className="mb-3 text-xl font-bold text-gray-900 dark:text-white">
        {title}
      </h3>

      <p className="mb-5 text-gray-600 dark:text-gray-300">
        {description}
      </p>

      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-blue-600 hover:underline"
        >
          Ver projeto →
        </a>
      )}
    </article>
  )
}