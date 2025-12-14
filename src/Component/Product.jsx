import React from 'react'
import { Link, Outlet } from 'react-router'



function Product() {
  return (
    <>
        <h1>Product</h1>
         <nav>
            <Link to="Phone">Phone</Link> | 
            <Link to="Laptop">Laptop</Link> |
        </nav>
        <Outlet />
    
    
    </>
  )
}

export default Product