import React from 'react'
import Header from './components/invento/Header'
import Create from './components/invento/Create'
import Products from './components/invento/Products'
import Footer from './components/invento/Footer'

const Invento = () => {
  return (
    <div className='container'>
        <Header/>
        <Create/>
        <Products/>
        <Footer/>
    </div>
  )
}

export default Invento