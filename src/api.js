import { addDoc, collection, deleteDoc, doc, getDoc, getDocs, onSnapshot, query, serverTimestamp, setDoc, updateDoc, where } from "firebase/firestore"
import { db } from "./firebase"
import { deleteImage } from "./cloudinaryUtils"

export const updateAvatar = async (uid, public_id) => {
    try {
        const docRef = doc(db, "avatars", uid)
        const docSnap = await getDoc(docRef)
        if (!docSnap.exists()) {
            await setDoc(docRef, { uid, public_id })
        } else {
            const oldPublicId = docSnap.data().public_id
            await updateDoc(docRef, { public_id })
            await deleteImage(oldPublicId)
        }
    } catch (error) {
        console.log("Avatar frissítési hiba:", error);
        throw error
    }
}

export const deleteAvatar = async (uid) => {
    try {
        const docRef = doc(db, "avatars", uid)
        const docSnap = await getDoc(docRef)
        if (docSnap.exists()) {
            const publicId = docSnap.data().public_id
            await deleteDoc(docRef)
            await deleteImage(publicId)
        }
    } catch (error) {
        console.log("Avatar törlési hiba:", error);
        throw error
    }
}

export const getCategories = async () => {
    try {
        const result = await getDocs(collection(db, "categories"))
        if (!result.empty) {
            const categList = result.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            return categList
        }
    } catch (error) {
        console.log(error.code);
        console.log(error.message);
    }
}

export const getConditions = async () => {
    try {
        const result = await getDocs(collection(db, "conditions"))
        if (!result.empty) {
            const condList = result.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            return condList
        }
    } catch (error) {
        console.log(error.code);
        console.log(error.message);
    }
}

export const saveUser = async (user) => {
    try {
        const userRef = doc(db, "users", user.uid)
        const userDoc = await getDoc(userRef)
        if (!userDoc.exists()) {
            await setDoc(userRef, {
                name: user.displayName,
                email: user.email,
                photo: user.photoURL,
                role: "user",
                createdAt: serverTimestamp()
            });

        }
        return true

    } catch (error) {
        console.log(error.message);
        return false
    }
}

export const addProduct = async (product) => {
    try {
        const docRef=await addDoc(collection(db,"products"),{...product,createdAt:serverTimestamp()})
        return docRef
    } catch (error) {
        console.log(error.message);
        throw error
    }
}

export const updateProduct = async (id, data) => {
    try {
        await updateDoc(doc(db, "products", id), { ...data, updatedAt: serverTimestamp() })
    } catch (error) {
        console.log(error.message);
        throw error
    }
}

export const deleteProduct = async (product) => {
    try {
        await deleteDoc(doc(db, "products", product.id))
        await Promise.all((product.images ?? []).map(image => deleteImage(image.public_id)))
    } catch (error) {
        console.log(error.message);
        throw error
    }
}

export const getProductsRealtime = (callback, filter = {}) => {
    let productsQuery = collection(db, "products")
    if (filter.category_id) productsQuery = query(productsQuery, where("category_id", "==", filter.category_id))
    if (filter.uid) productsQuery = query(productsQuery, where("uid", "==", filter.uid))
    const searched = filter.searchedTitle?.trim().toLowerCase()
    return onSnapshot(productsQuery, (snapshot) => {
        let list = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        if (searched) list = list.filter(p => p.product_name?.toLowerCase().includes(searched))
        callback(list)
    })
}

export const getUserById = async (uid) => {
    try {
        const snap = await getDoc(doc(db, "users", uid))
        return snap.exists() ? snap.data() : null
    } catch (error) {
        console.log(error.message);
        return null
    }
}
