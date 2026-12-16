import React, { useContext } from 'react'
import emailjs from '@emailjs/browser'
import { useForm } from 'react-hook-form'
import { toastSuccess, toastError } from '../toast'
import { UserContext } from '../context/UserContext'

const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const publicKey = import.meta.env.VITE_PUBLIC_KEY

export const ContactSellerForm = ({ seller, product }) => {
  const { user } = useContext(UserContext)
  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm()

  const sendEmail = async ({ message }) => {
    const params = {
      to_email: seller.email,
      to_name: seller.name,
      from_name: user.displayName,
      from_email: user.email,
      reply_to: user.email,
      product_name: product.product_name,
      message,
      time: new Date().toLocaleString('hu-HU'),
    }
    try {
      await emailjs.send(serviceId, templateId, params, { publicKey })
      toastSuccess("Üzenet elküldve!")
      reset()
    } catch (error) {
      console.log("Email küldési hiba:", error)
      toastError("Nem sikerült elküldeni az üzenetet.")
    }
  }

  return (
    <form onSubmit={handleSubmit(sendEmail)} className="mt-3 space-y-2">
      <h4 className="font-semibold">Üzenet az eladónak</h4>
      <textarea className="textarea w-full h-28" placeholder="Írd meg az üzeneted..."
        {...register('message', { required: "Az üzenet kötelező.", minLength: { value: 10, message: "Legalább 10 karaktert írj." } })} />
      {errors.message && <p className="text-sm text-error">{errors.message.message}</p>}
      <div className="flex justify-end">
        <button type="submit" disabled={isSubmitting} className="btn btn-primary">
          {isSubmitting ? "Küldés..." : "Üzenet küldése"}
        </button>
      </div>
    </form>
  )
}
