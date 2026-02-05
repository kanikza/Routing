import { Routes, Route, Navigate, Link } from 'react-router-dom'
import Homepage from './pages/Homepage'
import About from './pages/About'
import Product from './pages/Product'
import NotFound from './pages/NotFound'

function App() {
  return (
    <>
      <nav>
        <ul>
          <li><Link to="/homepage">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/product/123">Product</Link></li>
          <li><Link to="/product/456">Product</Link></li>
        </ul>
      </nav>
      <div className="app-layout">
        <main className="main-content">
          <Routes>
            <Route path="/homepage" element={<Homepage />} />
            <Route path="/about" element={<About />} />
            <Route path="/product/:id" element={<Product />} />
            <Route path="/" element={<Navigate to="/homepage" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <footer className="footer">
          <p>&copy; Copyrights 2026</p>
        </footer>
      </div>
    </>
  )
}

export default App
