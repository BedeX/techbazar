import React, { useContext } from 'react'
import { CategContext } from '../context/CategContext'
import { CondContext } from '../context/CondContext'

export const ProductFields = ({ register, errors }) => {
  const { categories } = useContext(CategContext)
  const { conditions } = useContext(CondContext)

  return (
    <>
      <fieldset className="fieldset">
        <label className="label" >Termék neve</label>
        <input type="text" {...register('product_name', { required: "A termék neve kötelező" })} className="input w-full" />

        {errors.product_name && <p className='text-sm text-error'>{errors.product_name.message}</p>}

      </fieldset>

      <fieldset className="fieldset">
        <label className="label" >Kategória *</label>
        <select className='select w-full' {...register('category_id', { required: "Válassz kategóriát!" })}>
          <option value="">Válassz kategóriát...</option>
          {categories && categories.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
        </select>
        {errors.category_id && <p className='text-sm text-error'>{errors.category_id.message}</p>}
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" >Ár(Ft)</label>
        <input type="number" {...register('price', { required: "A termék árának megadása kötelező.", min: { value: 1, message: "Az ár legalább 1 Ft." } })} className="input w-full" />

        {errors.price && <p className='text-sm text-error'>{errors.price.message}</p>}

      </fieldset>

      <fieldset className="fieldset">
        <label className="label" >Állapot *</label>
        <select className='select w-full' {...register('condition_id', { required: "Add meg a termék állapotát!" })}>
          <option value="">Termék állapota...</option>
          {conditions && conditions.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
        </select>
        {errors.condition_id && <p className='text-sm text-error'>{errors.condition_id.message}</p>}
      </fieldset>

      <fieldset className="fieldset">
        <label className="label" >Termékleírás *</label>
        <textarea {...register('description', { required: "A termékleírás kötelező.", minLength: { value: 10, message: "Legalább 10 karaktert írj." } })} className="textarea w-full h-32" />

        {errors.description && <p className='text-sm text-error'>{errors.description.message}</p>}

      </fieldset>
    </>
  )
}
