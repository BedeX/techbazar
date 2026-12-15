import React, { useContext } from 'react'
import { CategContext } from '../context/CategContext'

export const CategoriesFilter = ({ selectedCateg, setSelectedCateg }) => {
  const { categories } = useContext(CategContext)

  return (
    <div className="flex flex-wrap gap-4 justify-center p-4">
      <label className="flex items-center gap-1 cursor-pointer">
        <input type="radio" name="categ" className="radio" checked={selectedCateg === ''} onChange={() => setSelectedCateg('')} />
        Összes kategória
      </label>
      {categories?.map(obj => (
        <label key={obj.id} className="flex items-center gap-1 cursor-pointer">
          <input type="radio" name="categ" className="radio" checked={selectedCateg === obj.id} onChange={() => setSelectedCateg(obj.id)} />
          {obj.name}
        </label>
      ))}
    </div>
  )
}
