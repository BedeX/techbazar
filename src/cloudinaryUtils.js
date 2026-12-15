import axios from "axios"
import imageCompression from "browser-image-compression"

const API_URL = "http://localhost:8000/api/"

//feltöltés:
export const uploadImage = async (file) => {
    try {
        const compressed = await imageCompression(file, { maxSizeMB: 1, maxWidthOrHeight: 800, useWebWorker: true })
        const formData = new FormData()
        formData.append("image", compressed, file.name)
        const resp = await axios.post(API_URL + "upload", formData)
        return resp.data //url, public_id
    } catch (error) {
        console.log("Feltöltés sikertelen:", error);
        return null
    }
}

//törlés:
export const deleteImage = async (public_id) => {
    try {
        const resp = await axios.post(API_URL + "delete-image", { public_id })
        return resp.data
    } catch (error) {
        console.log("Törlés sikertelen:", error);
        return null
    }
}
