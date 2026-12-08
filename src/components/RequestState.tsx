import type { RequestStatus } from '../types'

interface RequestStateProps {
  status: Exclude<RequestStatus, 'success'>
}

export default function RequestState({ status }: RequestStateProps) {
  if (status === 'loading') {
    return (
      <p role="status" className="rounded-xl border border-stone-300 bg-white p-5 text-stone-700">
        Загрузка товаров...
      </p>
    )
  }

  return (
    <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-5 font-medium text-red-900">
      Не удалось загрузить товары
    </p>
  )
}
