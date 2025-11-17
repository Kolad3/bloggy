import React from 'react'
import { useContext } from 'react'
import { AppNameContext } from '../../context/AppNameContext.jsx'
import { ProductContext } from '../../context/ProductContext.jsx'

const Header = () => {
  const {theme} = useContext(AppNameContext);
  const {products} = useContext(ProductContext)

  return (
    <div className="row header" >
        <div className="col text-center">
          <h3>Current Theme: {theme}</h3>
            <h1 className="mb-3"> Product Inventory </h1>
            <button type="button" className="btn btn-primary">
            Count <span className="badge  mine">{products.length}</span>
            </button>
        </div>
    </div>

  )
}

export default Header