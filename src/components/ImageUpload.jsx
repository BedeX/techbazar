import { useEffect, useState } from "react"
import { useDropzone } from "react-dropzone"
import { MdDeleteForever } from "react-icons/md"

export const ImageUpload = ({ images, setImages, max = 1 }) => {
  const [previews, setPreviews] = useState([])

  // Előnézeti képek létrehozása
  useEffect(() => {
    const list = images.map(file => ({ file, url: URL.createObjectURL(file) }))
    setPreviews(list)
    return () => list.forEach(image => URL.revokeObjectURL(image.url))
  }, [images])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { "image/*": [".jpg", ".jpeg", ".png", ".webp"] },
    multiple: max > 1,
    onDrop: acceptedFiles => {
      // egy képnél az új kép felülírja a régit
      if (max === 1) return setImages(acceptedFiles.slice(0, 1))
      setImages([...images, ...acceptedFiles].slice(0, max))
    },
  })

  const removeImage = (index) => setImages(images.filter((_, i) => i !== index))

  return (
    <div className="space-y-3">
      <div
        {...getRootProps()}
        className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer
          ${isDragActive ? "border-primary bg-primary/10" : "border-base-300"}`}
      >
        <input {...getInputProps()} />
        <p>{isDragActive ? "Engedd el a képet!" : "Húzd ide a képet, vagy kattints a kiválasztáshoz!"}</p>
        <p className="text-sm text-base-content/60 mt-1">JPG, PNG, WEBP{max > 1 ? ` - maximum ${max} kép` : ""}</p>
      </div>

      {previews.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {previews.map((image, index) => (
            <div key={image.url} className="relative">
              <img src={image.url} alt={`Előnézet ${index + 1}`} className="w-full h-28 object-cover rounded-lg" />
              <button type="button" onClick={() => removeImage(index)} className="btn btn-circle btn-xs btn-error absolute top-1 right-1">
                <MdDeleteForever />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
