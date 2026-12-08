import { collection, doc, getDoc, getDocs, serverTimestamp, setDoc } from "firebase/firestore"
import { db } from "./firebase"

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