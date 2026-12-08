import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="max-w-2xl rounded-xl border border-stone-300 bg-white p-5 sm:p-8">
      <h1 className="font-serif text-3xl leading-tight font-semibold sm:text-4xl">Маршрут не найден</h1>
      <Link
        to="/"
        className="mt-3 inline-flex min-h-11 items-center rounded-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
      >
        К каталогу
      </Link>
    </section>
  )
}
