import React from 'react'
import { useContext } from 'react'
import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { RiUser3Fill } from "react-icons/ri"
import { ImageUpload } from '../components/ImageUpload'
import { MyProducts } from '../components/MyProducts'
import { toastSuccess, toastError } from '../toast'
import { UserContext } from '../context/UserContext'

export const UserProfile = () => {
  const { user, isLoggedIn, loading, updateUser, deleteAccount } = useContext(UserContext)
  const [images, setImages] = useState([])
  const [saving, setSaving] = useState(false)
  const navigate = useNavigate()

  if (loading) return null
  if (!isLoggedIn) return <Navigate to="/" replace />

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (images.length === 0) return
    setSaving(true)
    try {
      await updateUser(images[0])
      toastSuccess("Sikeres profil módosítás!")
      setImages([])
    } catch (error) {
      console.log("Hiba a profil frissítés során:", error);
      toastError("Hiba a profil frissítés során.")
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm("Biztosan törölni szeretnéd a fiókodat?")) return
    try {
      await deleteAccount()
      navigate('/')
    } catch (error) {
      console.log("Hiba a fiók törlése során:", error);
      toastError("Nem sikerült törölni a fiókot.")
    }
  }

  return (
    <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
      <section className="w-full max-w-sm shrink-0 text-center space-y-4">
        <h1 className="text-2xl font-bold">Profil módosítása</h1>

        <div className="flex flex-col items-center gap-2">
          <p className="font-semibold">Felhasználó név: {user.displayName}</p>
          <p>Email cím: {user.email}</p>
          {user.photoURL ? <img alt="user" src={user.photoURL} referrerPolicy="no-referrer" className="rounded-full size-24 object-cover" /> : <RiUser3Fill className="size-24" />}
        </div>

        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow p-6 space-y-4">
          <label className="label">Új profilkép</label>
          <ImageUpload images={images} setImages={setImages} />
          <button type="submit" disabled={saving} className="btn btn-primary w-full">
            {saving ? "Feltöltés..." : "Profil frissítése"}
          </button>
        </form>

        <button onClick={handleDelete} className="btn btn-error">Fiók törlése</button>
      </section>

      <MyProducts uid={user.uid} />
    </div>
  )
}
