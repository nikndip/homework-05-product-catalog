import { Link } from 'react-router-dom'
import ProductList from '../components/ProductList'
import type { Product } from '../types'

interface FavoritesPageProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function FavoritesPage({ products, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  return (
    <>
      <h1 className="mb-6 font-serif text-4xl leading-tight font-semibold tracking-tight sm:text-5xl">Избранное</h1>
      {products.length === 0 ? (
        <div className="rounded-xl border border-stone-300 bg-white p-5 sm:p-8">
          <p role="status" className="text-lg text-stone-700">В избранном пока ничего нет</p>
          <Link
            to="/"
            className="mt-3 inline-flex min-h-11 items-center rounded-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
          >
            К каталогу
          </Link>
        </div>
      ) : (
        <ProductList products={products} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </>
  )
}
