import { onAuthStateChanged, signOut } from 'firebase/auth'
import React from 'react'
import { createContext } from 'react'
import { auth } from '../firebase'
import { useState } from 'react'
import { useEffect } from 'react'

export const UserContext = createContext()

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null)

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => setUser(currentUser))
        return () => unsubscribe()
    }, [])

    const logoutUser = async () => {
        await signOut(auth)
    }
    return (
        <UserContext.Provider value={{user,logoutUser, isLoggedIn:!!user}}>
            {children}
        </UserContext.Provider>
    )
}
