import React from 'react'

export const SearchBar = ({ value, onChange }) => {
  return (
    <div className="flex justify-center mb-4">
      <input type="search" className="input w-full max-w-md" placeholder="Keresés terméknév alapján..."
        value={value} onChange={e => onChange(e.target.value)} />
    </div>
  )
}
