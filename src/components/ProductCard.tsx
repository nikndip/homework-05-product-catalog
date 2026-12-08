import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (productId: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex h-full flex-col rounded-xl border border-stone-300 bg-white p-5 sm:p-6">
      <p className="wrap-break-word text-sm font-semibold text-emerald-800">{product.category}</p>
      <h2 className="mt-2 wrap-break-word text-xl leading-tight font-semibold">
        <Link
          to={`/products/${product.id}`}
          className="rounded-sm decoration-emerald-800 underline-offset-4 hover:text-emerald-800 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
        >
          {product.title}
        </Link>
      </h2>
      <dl className="mt-auto flex flex-wrap items-baseline gap-x-2 gap-y-1 pt-5">
        <dt className="text-sm text-stone-600">Цена</dt>
        <dd className="text-lg font-semibold tabular-nums">{product.price}</dd>
      </dl>
      <button
        type="button"
        onClick={() => onToggleFavorite(product.id)}
        className={
          isFavorite
            ? 'mt-4 min-h-11 cursor-pointer self-start rounded-lg border border-emerald-700 bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-950 hover:bg-emerald-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800'
            : 'mt-4 min-h-11 cursor-pointer self-start rounded-lg border border-stone-400 px-4 py-2 text-sm font-semibold text-stone-800 hover:border-emerald-700 hover:bg-emerald-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800'
        }
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  )
}
