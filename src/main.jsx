import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.css'
// import App from './App.jsx'
// import Greeting from './Greetings.jsx'
// import Layout from './Layout'
import Blogger from './Blogger'
import Playground from './Playground'
import Invento from './Invento'
import {AppNameProvider} from './context/AppNameContext'
import { ProductProvider } from './context/ProductContext'


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App/>
    <Greeting/> */}
    {/* <Layout/> */}
    <Blogger/>
    {/* <Playground/> */}
    {/* <AppNameProvider/> */}
    {/* <AppNameProvider>
      <ProductProvider>
        <Invento/>
      </ProductProvider>
    </AppNameProvider> */}
    
    {/* <AppNameProvider/> */}


  </StrictMode>
)
