import ProductCard from './ProductCard'
import type { Product } from '../types'

interface ProductListProps {
  products: Product[]
  favoriteIds: number[]
  onToggleFavorite: (productId: number) => void
}

export default function ProductList({ products, favoriteIds, onToggleFavorite }: ProductListProps) {
  return (
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <li key={product.id} className="min-w-0">
          <ProductCard
            product={product}
            isFavorite={favoriteIds.includes(product.id)}
            onToggleFavorite={onToggleFavorite}
          />
        </li>
      ))}
    </ul>
  )
}
