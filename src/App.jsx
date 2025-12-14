import { Route, Routes, Link, useParams } from 'react-router'
import './App.css'
import Home from './Component/Home'
import About from './Component/About'
import Contact from './Component/Contact'
import Product from './Component/Product'
import Phone from './Component/Phone'
import Laptop from './Component/Laptop'



function App() {
  const User = () => {
    console.log(useParams())
    const { id } = useParams()
    return (
      <div>
        <h1>User {id}</h1>
      </div>
    )
  }


  return (
    <>
    <nav>
      <Link to="/">Home</Link> | 
      <Link to="/about">About</Link> |
      <Link to="/contact">Contact</Link> |
      <Link to="/user/1">User</Link> |
      <Link to="/Product">Product</Link>
    </nav>


      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/user/:id" element={<User />} />

          <Route path="/Product" element={<Product />} >
            <Route path="Phone" element={<Phone />} />
            <Route path="Laptop" element={<Laptop />} />
          </Route>


        <Route path="*" element={<h1>404 -Page not fount</h1>} />
      </Routes>
     
    </>
  )
}

export default App
