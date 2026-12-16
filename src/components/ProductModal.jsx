import React, { useContext, useEffect, useState } from 'react'
import { Link } from 'react-router'
import { UserContext } from '../context/UserContext'
import { getUserById } from '../api'
import { ProductImages } from './ProductImages'
import { ContactSellerForm } from './ContactSellerForm'

export const ProductModal = ({ product, categoryName, conditionName, onClose }) => {
  const { user, isLoggedIn } = useContext(UserContext)
  const [seller, setSeller] = useState(null)

  useEffect(() => {
    if (isLoggedIn && product.uid) getUserById(product.uid).then(setSeller)
  }, [isLoggedIn, product.uid])

  return (
    <dialog className="modal modal-open" onClick={onClose}>
      <div className="modal-box max-w-2xl" onClick={e => e.stopPropagation()}>
        <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>✕</button>
        <h3 className="font-bold text-xl mb-2">{product.product_name}</h3>
        <div className="h-64 bg-white flex justify-center mb-2">
          <ProductImages images={product.images} alt={product.product_name} className="h-full object-contain" />
        </div>
        <p className="text-sm text-gray-500">{categoryName} | {conditionName}</p>
        {isLoggedIn ? (
          <>
            <p className="font-bold text-fuchsia-600 text-lg my-2">{Number(product.price).toLocaleString('hu-HU')} Ft</p>
            <p className="whitespace-pre-line mb-4">{product.description}</p>
            <div className="bg-base-200 rounded-lg p-3">
              <h4 className="font-semibold mb-1">Eladó adatai</h4>
              {seller ? (
                <>
                  <p>{seller.name}</p>
                  <a className="link link-primary" href={`mailto:${seller.email}`}>{seller.email}</a>
                </>
              ) : <p className="text-gray-500">Az eladó adatai nem érhetők el.</p>}
            </div>
            {seller?.email && product.uid !== user.uid && <ContactSellerForm seller={seller} product={product} />}
          </>
        ) : (
          <p className="mt-4">Az ár, a teljes leírás és az eladó adatai megtekintéséhez{' '}
            <Link to="/login" className="link link-primary">jelentkezz be</Link>!</p>
        )}
      </div>
    </dialog>
  )
}
