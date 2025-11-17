import { createContext, useState } from 'react'

const ProductContext = createContext()

const ProductProvider = ({children}) => {
    // ASSUME WE SEND A REQUEST TO AN ENDPOINT AND IT RETURNS THE DATA BELOW 

    const dummy = [
        {
            id: 1,
            name: 'HP Laptop',
            qty: 5
        },
        {
            id: 2,
            name: 'Dell Laptop',
            qty: 3
        }
    ]
    const[products, setProducts] = useState(dummy);

    return (
        <ProductContext.Provider value={{products, setProducts}}>
            {children}
        </ProductContext.Provider>
    )


}

export {ProductContext,ProductProvider}