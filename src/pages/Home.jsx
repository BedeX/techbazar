import React, { useEffect, useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { getCategories } from '../api'
import { CategoryCard } from '../components/CategoryCard'

export const Home = () => {
  const [categories, setCategories] = useState(null)
  const navigate = useNavigate()

  useEffect(() => {
    getCategories().then(setCategories)
  }, [])

  return (
    <section className="text-center py-16">
      <h1 className="text-4xl font-bold text-fuchsia-600 mb-4">Üdv a TechBazáron!</h1>
      <p className="text-gray-600 mb-8">Vedd és add a használt teches cuccokat egyszerűen.</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {categories?.map((category, i) => (
          <CategoryCard
            key={category.id}
            category={category}
            index={i}
            onClick={() => navigate(`/products?category=${category.id}`)}
          />
        ))}
      </div>

{/*       <NavLink
        to="/products"
        className="inline-block bg-fuchsia-600 text-white px-6 py-3 rounded-md hover:bg-fuchsia-700 transition-colors"
      >
        Termékek böngészése
      </NavLink> */}
    </section>
  )
}
