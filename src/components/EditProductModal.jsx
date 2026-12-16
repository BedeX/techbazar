import React, { useState } from 'react'
import { useForm } from 'react-hook-form'
import { MdDeleteForever } from 'react-icons/md'
import { toastSuccess, toastError } from '../toast'
import { updateProduct } from '../api'
import { deleteImage, uploadImage } from '../cloudinaryUtils'
import { ImageUpload } from './ImageUpload'
import { ProductFields } from './ProductFields'

const MAX_IMAGES = 5
const NO_FILES = []

export const EditProductModal = ({ product, onClose }) => {
  const { product_name, category_id, price, condition_id, description } = product
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { product_name, category_id, price, condition_id, description }
  })
  const [images, setImages] = useState(product.images ?? [])
  const freeSlots = MAX_IMAGES - images.length
  const [draggedIndex, setDraggedIndex] = useState(null)

  const addFiles = (files) => {
    setImages([...images, ...files.map(file => ({ file, url: URL.createObjectURL(file) }))])
  }

  const moveImage = (targetIndex) => {
    if (draggedIndex === null) return
    const list = [...images]
    const [moved] = list.splice(draggedIndex, 1)
    list.splice(targetIndex, 0, moved)
    setImages(list)
    setDraggedIndex(null)
  }

  const saveProduct = async (data) => {
    try {
      const results = await Promise.all(images.map(image => image.file ? uploadImage(image.file) : image))
      if (results.includes(null)) return toastError("Nem sikerült feltölteni a képeket.")

      const savedImages = results.map(({ url, public_id }) => ({ url, public_id }))
      await updateProduct(product.id, { ...data, images: savedImages })

      const removed = (product.images ?? []).filter(old => !savedImages.some(image => image.public_id === old.public_id))
      removed.forEach(image => deleteImage(image.public_id))

      onClose()
      toastSuccess("Sikeres módosítás!")
    } catch (error) {
      console.log("Mentési hiba:", error)
      toastError("Nem sikerült menteni a módosítást.")
    }
  }

  return (
    <dialog className="modal modal-open">
      <div className="modal-box max-w-2xl">
        <button type="button" disabled={isSubmitting} className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2" onClick={onClose}>✕</button>
        <h3 className="font-bold text-xl mb-2">Hirdetés szerkesztése</h3>

        <form onSubmit={handleSubmit(saveProduct)} className="space-y-2">
          <ProductFields register={register} errors={errors} />

          <fieldset className="fieldset">
            <label className="label">Termékképek</label>
            {images.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {images.map((image, index) => (
                  <div key={image.url} draggable
                    onDragStart={() => setDraggedIndex(index)}
                    onDragOver={e => e.preventDefault()}
                    onDrop={e => { e.preventDefault(); moveImage(index) }}
                    onDragEnd={() => setDraggedIndex(null)}
                    className={`relative cursor-move ${draggedIndex === index ? 'opacity-50' : ''}`}>
                    <img src={image.url} alt={`Kép ${index + 1}`} draggable={false} className="w-full h-28 object-cover rounded-lg" />
                    {index === 0 && <span className="badge badge-primary badge-sm absolute bottom-1 left-1">Borítókép</span>}
                    <button type="button" onClick={() => setImages(images.filter(i => i !== image))} className="btn btn-circle btn-xs btn-error absolute top-1 right-1">
                      <MdDeleteForever />
                    </button>
                  </div>
                ))}
              </div>
            )}
            {images.length > 1 && <p className="text-sm text-gray-500">A sorrendet a képek húzásával módosíthatod.</p>}
            {freeSlots > 0 && <ImageUpload images={NO_FILES} setImages={addFiles} max={freeSlots} />}
          </fieldset>

          <div className="flex justify-end gap-2 pt-4">
            <button type="button" disabled={isSubmitting} className="btn btn-soft" onClick={onClose}>Mégse</button>
            <button type="submit" disabled={isSubmitting} className="btn btn-primary">{isSubmitting ? "Mentés..." : "Mentés"}</button>
          </div>
        </form>
      </div>
    </dialog>
  )
}
