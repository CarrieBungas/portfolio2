export default function Button({ children, onClick, href }) {
  const style = "inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700"

  if (href) {
    return (
      <a href={href} className={style}>
        {children}
      </a>
    )
  }

  return (
    <button onClick={onClick} className={style}>
      {children}
    </button>
  )
}