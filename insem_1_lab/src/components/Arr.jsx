import React from 'react'
import { Link, Route, Routes } from 'react-router-dom'
import Kids from './Kids'
import Electronics from './Electronics'
import Fashion from './Fashion'

const Master = () => {
  return (
    <div>
      <h1>Shop Categories</h1>
      <nav>
        <Link to="/electronics">Electronics</Link> |{" "}
        <Link to="/kids">Kids</Link> |{" "}
        <Link to="/fashion">Fashion</Link>
      </nav>

      <Routes>
        <Route path="/" element={<h2>Welcome! Select a category.</h2>} />
        <Route path="/electronics" element={<Electronics />} />
        <Route path="/kids" element={<Kids />} />
        <Route path="/fashion" element={<Fashion />} />
        {/* fallback route */}
        <Route path="*" element={<h2>Page not found</h2>} />
      </Routes>
    </div>
  )
}

export default Master
