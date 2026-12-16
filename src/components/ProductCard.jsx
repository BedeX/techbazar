import React, { useContext, useState } from 'react'
import { CategContext } from '../context/CategContext'
import { CondContext } from '../context/CondContext'
import { ProductImages } from './ProductImages'
import { ProductModal } from './ProductModal'

export const ProductCard = (product) => {
  const { product_name, images, category_id, condition_id, description } = product
  const { categories } = useContext(CategContext)
  const { conditions } = useContext(CondContext)
  const [showModal, setShowModal] = useState(false)
  const category = categories?.find(c => c.id === category_id)
  const condition = conditions?.find(c => c.id === condition_id)

  return (
    <div className="card bg-base-100 shadow-sm h-full">
      <figure className="h-52 bg-white">
        <ProductImages images={images} alt={product_name} className="w-full h-full object-contain p-2" />
      </figure>
      <div className="card-body flex flex-col">
        <h2 className="card-title">{product_name}</h2>
        <p className="text-sm text-gray-500">{category?.name} | {condition?.name}</p>
        <p className="line-clamp-3 grow-0">{description}</p>
        <div className="card-actions justify-end mt-auto">
          <button className="btn btn-primary" onClick={() => setShowModal(true)}>Érdekel</button>
        </div>
      </div>
      {showModal && <ProductModal {...{ product, onClose: () => setShowModal(false), categoryName: category?.name, conditionName: condition?.name }} />}
    </div>
  )
}
