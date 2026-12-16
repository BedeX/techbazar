import React, { useContext, useEffect, useState } from 'react'
import { CategContext } from '../context/CategContext'
import { CondContext } from '../context/CondContext'
import Swal from 'sweetalert2'
import { toastSuccess, toastError } from '../toast'
import { deleteProduct, getProductsRealtime } from '../api'
import { EditProductModal } from './EditProductModal'

export const MyProducts = ({ uid }) => {
  const { categories } = useContext(CategContext)
  const { conditions } = useContext(CondContext)
  const [products, setProducts] = useState(null)
  const [editing, setEditing] = useState(null)

  useEffect(() => {
    const unsubscribe = getProductsRealtime(setProducts, { uid })
    return () => unsubscribe()
  }, [uid])

  const handleDelete = async (product) => {
    const { isConfirmed } = await Swal.fire({
      icon: "warning",
      title: "Biztosan törlöd a hirdetést?",
      text: product.product_name,
      showCancelButton: true,
      confirmButtonText: "Törlés",
      cancelButtonText: "Mégse",
    })
    if (!isConfirmed) return
    try {
      await deleteProduct(product)
      toastSuccess("A hirdetés törölve.")
    } catch (error) {
      toastError("Nem sikerült törölni a hirdetést.")
    }
  }

  return (
    <section className="w-full max-w-2xl min-w-0">
      <details className="collapse collapse-arrow bg-white rounded-xl shadow">
        <summary className="collapse-title text-xl font-bold">
          Saját hirdetéseim{products && ` (${products.length})`}
        </summary>
        <div className="collapse-content">
          {!products ? <p className="text-center"><span className="loading loading-spinner text-primary"></span></p>
            : products.length === 0 ? <p className="text-center">Még nincs feladott hirdetésed.</p>
            : (
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {products.map(product => (
                  <li key={product.id} className="border border-base-300 rounded-lg p-2 flex flex-col gap-1 text-center">
                    <img src={product.images?.[0]?.url || '/noImage.jpg'} alt={product.product_name} className="w-full h-24 object-contain" />
                    <h3 className="font-semibold text-sm truncate" title={product.product_name}>{product.product_name}</h3>
                    <p className="text-xs text-gray-500 truncate">
                      {categories?.find(c => c.id === product.category_id)?.name} | {conditions?.find(c => c.id === product.condition_id)?.name}
                    </p>
                    <p className="font-bold text-sm text-fuchsia-600">{Number(product.price).toLocaleString('hu-HU')} Ft</p>
                    <div className="flex flex-wrap justify-center gap-1 mt-auto">
                      <button className="btn btn-primary btn-xs" disabled={!categories || !conditions} onClick={() => setEditing(product)}>Szerkesztés</button>
                      <button className="btn btn-error btn-xs" onClick={() => handleDelete(product)}>Törlés</button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
        </div>
      </details>

      {editing && <EditProductModal product={editing} onClose={() => setEditing(null)} />}
    </section>
  )
}
