import { useState } from 'react'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'
import SearchForm from '../components/SearchForm'
import type { Product, RequestStatus } from '../types'

interface CatalogPageProps {
  products: Product[]
  status: RequestStatus
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [submittedQuery, setSubmittedQuery] = useState('')
  const visibleProducts = products.filter((product) => product.title.toLowerCase().includes(submittedQuery))

  return (
    <>
      <section className="rounded-2xl border border-stone-300 bg-stone-50 p-5 sm:p-8">
        <h1 className="mb-6 font-serif text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">
          Каталог товаров
        </h1>
        <SearchForm onSearch={(query) => setSubmittedQuery(query.toLowerCase())} />
      </section>

      <div className="mt-6 sm:mt-8">
        {status !== 'success' ? (
          <RequestState status={status} />
        ) : visibleProducts.length === 0 ? (
          <p role="status" className="rounded-xl border border-stone-300 bg-white p-5 text-stone-700">
            Ничего не найдено
          </p>
        ) : (
          <>
            <p role="status" className="mb-3 text-sm font-medium text-stone-700">
              Товаров: {visibleProducts.length}
            </p>
            <ProductList products={visibleProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
          </>
        )}
      </div>
    </>
  )
}
