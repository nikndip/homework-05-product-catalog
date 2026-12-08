import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
}

export default function SearchForm({ onSearch }: SearchFormProps) {
  const [query, setQuery] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const searchTerm = query.trim()

    if (searchTerm.length === 0) {
      setError('Введите название товара')
      return
    }

    if (searchTerm.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }

    setError('')
    onSearch(searchTerm)
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl">
      <label htmlFor="product-query" className="mb-2 block text-sm font-semibold text-stone-700">
        Название товара
      </label>
      <div className="flex flex-col gap-2 sm:flex-row">
        <input
          id="product-query"
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? 'product-query-error' : undefined}
          className="min-h-12 min-w-0 flex-1 rounded-lg border border-stone-400 bg-white px-4 text-base placeholder:text-stone-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800 aria-invalid:border-red-700"
          placeholder="Например, mascara"
        />
        <button
          type="submit"
          className="min-h-12 cursor-pointer rounded-lg bg-emerald-800 px-6 font-semibold text-white hover:bg-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          Найти
        </button>
      </div>
      {error && (
        <p id="product-query-error" role="alert" className="mt-2 text-sm font-medium text-red-800">
          {error}
        </p>
      )}
    </form>
  )
}
