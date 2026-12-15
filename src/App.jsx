import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { Home } from './pages/Home'
import { Products } from './pages/Products'
import { Login } from './pages/Login'
import { AddProduct } from './pages/AddProduct'
import { UserProfile } from './pages/UserProfile'
import { ProtectedRoute } from './components/ProtectedRoute'

const myRouter = createBrowserRouter([{
  path: '/',
  element: <Layout />,
  children: [
    { index: true, element: <Home /> },
    { path: 'products', element: <Products /> },
    { path: 'products/:categoryId', element: <Products /> },
    { path: 'login', element: <Login /> },
    { path: 'profile', element: <UserProfile/>},
    { element: <ProtectedRoute />,
      children: [
        {path: 'add-product', element: <AddProduct/>},
      ]
    }
  ]
}])

export const App = () => {
  return (
    <div>
      <RouterProvider router={myRouter} />
    </div>
  )
}
