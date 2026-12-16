import React, { useState } from 'react'
import { useContext } from 'react'
import { UserContext } from '../context/UserContext'
import { useForm } from 'react-hook-form';
import { Navigate } from 'react-router'
import { addProduct } from '../api'
import { deleteImage, uploadImage } from '../cloudinaryUtils'
import { ImageUpload } from '../components/ImageUpload'
import { ProductFields } from '../components/ProductFields'
import { toastSuccess, toastError } from '../toast'

export const AddProduct = () => {
  const { user, isLoggedIn, loading } = useContext(UserContext)
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const [images, setImages] = useState([])

  if (loading) return null
  if (!isLoggedIn) return <Navigate to="/" replace />

  const addNewProduct = async (data) => {
    console.log(data);
    const productData = data
    const newProduct = { ...productData, uid: user.uid, images: [] }
    try {
      if (images.length > 0) {
        const results = await Promise.all(images.map(file => uploadImage(file)))
        if (results.some(r => !r)) {
          await Promise.all(results.filter(Boolean).map(r => deleteImage(r.public_id)))
          toastError("Nem sikerült feltölteni a képeket.")
          return
        }
        newProduct.images = results.map(r => ({ url: r.url, public_id: r.public_id }))
      }
      await addProduct(newProduct)
      console.log('Sikeres hozzáadás')
      toastSuccess("Sikeres hirdetésfeladás.")
      reset()
      setImages([])
    } catch (error) {
      console.log(error);
      toastError("Nem sikerült feladni a hirdetést.")
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Hirdetés feladása</h1>
      <form onSubmit={handleSubmit(addNewProduct)} className="bg-white rounded-xl shadow p-6 space-y-2">
        <ProductFields register={register} errors={errors} />

        <fieldset className="fieldset">
          <label className="label" >Termékképek</label>
          <ImageUpload images={images} setImages={setImages} max={5} />
        </fieldset>

        <div className="flex justify-end gap-2 pt-4">
          <button type="button" className='btn btn-error btn-soft' onClick={() => { reset(); setImages([]) }}>Űrlap törlése</button>
          <button type="submit" className='btn btn-primary'>Hirdetés közzététele</button>
        </div>
      </form>
    </div>
  )
}
