import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { getProductsRealtime } from '../api'
import { ProductCard } from '../components/ProductCard'
import { CategoriesFilter } from '../components/CategoriesFilter'

export const Products = () => {
  const { categoryId = '' } = useParams()
  const navigate = useNavigate()
  const [products, setProducts] = useState(null)
  const [title, setTitle] = useState('')

  const setSelectedCateg = (id) => navigate(id ? `/products/${id}` : '/products')

  useEffect(() => {
    const unsubscribe = getProductsRealtime(setProducts, { category_id: categoryId, searchedTitle: title })
    return () => unsubscribe()
  }, [categoryId, title])

  return (
    <section>
      <h1 className="text-2xl font-bold mb-2">Hirdetések</h1>
      <CategoriesFilter selectedCateg={categoryId} setSelectedCateg={setSelectedCateg} />
      <div className="flex justify-center mb-4">
        <input type="search" className="input w-full max-w-md" placeholder="Keresés terméknév alapján..."
          value={title} onChange={e => setTitle(e.target.value)} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products && products.length > 0
          ? products.map(obj => <ProductCard key={obj.id} {...obj} />)
          : <p>Nincs találat!</p>}
      </div>
    </section>
  )
}
