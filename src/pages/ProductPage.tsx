import { Link, useParams } from 'react-router-dom'
import RequestState from '../components/RequestState'
import type { Product, RequestStatus } from '../types'

interface ProductPageProps {
  products: Product[]
  status: RequestStatus
}

export default function ProductPage({ products, status }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((entry) => String(entry.id) === id)

  return (
    <>
      <Link
        to="/"
        className="mb-4 inline-flex min-h-11 items-center rounded-sm font-semibold text-emerald-800 underline underline-offset-4 hover:text-emerald-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800"
      >
        К каталогу
      </Link>
      {status !== 'success' ? (
        <RequestState status={status} />
      ) : (
        <section className="max-w-2xl rounded-xl border border-stone-300 bg-white p-5 sm:p-8">
          <h1 className="wrap-break-word font-serif text-3xl leading-tight font-semibold sm:text-4xl">
            {product ? product.title : 'Товар не найден'}
          </h1>
          {product && (
            <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-stone-200 pt-5 sm:grid-cols-2">
              <div>
                <dt className="text-sm text-stone-600">Категория</dt>
                <dd className="mt-1 wrap-break-word font-semibold">{product.category}</dd>
              </div>
              <div>
                <dt className="text-sm text-stone-600">Цена</dt>
                <dd className="mt-1 font-semibold tabular-nums">{product.price}</dd>
              </div>
            </dl>
          )}
        </section>
      )}
    </>
  )
}
