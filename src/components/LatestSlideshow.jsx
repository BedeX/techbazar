import React, { useContext, useEffect, useState } from 'react'
import { RiArrowLeftSLine, RiArrowRightSLine } from 'react-icons/ri'
import { CategContext } from '../context/CategContext'
import { CondContext } from '../context/CondContext'
import { UserContext } from '../context/UserContext'
import { getProductsRealtime, getUserById } from '../api'
import { ProductModal } from './ProductModal'

const SellerName = ({ uid }) => {
  const [name, setName] = useState('')

  useEffect(() => {
    getUserById(uid).then(seller => setName(seller?.name))
  }, [uid])

  return name && <p className="text-sm text-gray-500 truncate">Eladó: {name}</p>
}

export const LatestSlideshow = () => {
  const { categories } = useContext(CategContext)
  const { conditions } = useContext(CondContext)
  const { isLoggedIn } = useContext(UserContext)
  const [products, setProducts] = useState([])
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [selected, setSelected] = useState(null)

  useEffect(() => {
    const unsubscribe = getProductsRealtime(list => setProducts(
      list
        .filter(p => p.images?.length > 0)
        .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0))
    ))
    return () => unsubscribe()
  }, [])

  const pages = [products.slice(0, 3), products.slice(3, 6), products.slice(6, 9)].filter(page => page.length > 0)
  const count = pages.length
  const current = count > 0 ? index % count : 0

  useEffect(() => {
    if (count < 2 || paused || selected) return
    const timer = setTimeout(() => setIndex((current + 1) % count), 4000)
    return () => clearTimeout(timer)
  }, [current, count, paused, selected])

  if (count === 0) return null

  const step = (direction) => setIndex((current + direction + count) % count)

  return (
    <div>
      <h2 className="text-xl font-bold mb-2">Legújabb hirdetések</h2>

      <div className="relative px-10" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
        <div className="overflow-hidden">
          <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${current * 100}%)` }}>
            {pages.map((page, i) => (
              <div key={page[0].id} className="w-full shrink-0 grid grid-cols-3 gap-4 p-1">
                {page.map(product => (
                  <button key={product.id} type="button" tabIndex={i === current ? 0 : -1} onClick={() => setSelected(product)} className="min-w-0 bg-white rounded-xl shadow p-2 cursor-pointer">
                    <img src={product.images[0].url} alt={product.product_name} className="w-full h-[18vh] min-h-24 object-contain" />
                    <p className="font-semibold truncate">{product.product_name}</p>
                    {isLoggedIn && <SellerName uid={product.uid} />}
                    <p className="font-bold text-sm text-fuchsia-600">
                      {isLoggedIn ? `${Number(product.price).toLocaleString('hu-HU')} Ft` : "Részletek"}
                    </p>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        {count > 1 && (
          <>
            <button type="button" aria-label="Előző" onClick={() => step(-1)} className="btn btn-circle btn-sm absolute left-0 top-1/2 -translate-y-1/2"><RiArrowLeftSLine /></button>
            <button type="button" aria-label="Következő" onClick={() => step(1)} className="btn btn-circle btn-sm absolute right-0 top-1/2 -translate-y-1/2"><RiArrowRightSLine /></button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="flex justify-center gap-2 mt-2">
          {pages.map((page, i) => (
            <button key={page[0].id} type="button" aria-label={`${i + 1}. oldal`} onClick={() => setIndex(i)}
              className={`size-3 rounded-full cursor-pointer ${i === current ? 'bg-fuchsia-600' : 'bg-gray-300'}`} />
          ))}
        </div>
      )}

      {selected && <ProductModal product={selected} onClose={() => setSelected(null)}
        categoryName={categories?.find(c => c.id === selected.category_id)?.name}
        conditionName={conditions?.find(c => c.id === selected.condition_id)?.name} />}
    </div>
  )
}
