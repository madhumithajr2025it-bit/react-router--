import { Routes, Route } from 'react-router-dom'
import ProductDetails from './pages/ProductDetails.jsx'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Products from './pages/Products.jsx'
import Contact from './pages/Contact.jsx'
import Login from './pages/Login.jsx'

import DashboardLayout from './pages/dashboard/DashboardLayout.jsx'
import Overview from './pages/dashboard/Overview.jsx'
import Profile from './pages/dashboard/Profile.jsx'
import Settings from './pages/dashboard/Settings.jsx'
import ProtectedRoute from './components/ProtectedRoute.jsx'
import ProductSearch from './pages/ProductSearch.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="container">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/products" element={<Products />} />
          
          <Route path="/products/:id" element={<ProductDetails />} />
          <Route path="/search" element={<ProductSearch />} />
          <Route path="*" element={<NotFound />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />

          <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <DashboardLayout />
    </ProtectedRoute>
  }
>
            <Route index element={<Overview />} />
            <Route path="profile" element={<Profile />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>
      </main>

      <Footer />
    </div>
  )
}