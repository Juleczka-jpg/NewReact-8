import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ProductImage from './components/ProductImage.jsx'
import kotomiller from './assets/kotomiller_wampir.jpg';
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
    <StrictMode>

        {/* Zewnętrzny URL */}
        <ProductImage
            src="https://i.pinimg.com/736x/89/45/14/894514fc9614cb131a66728573095ef9.jpg"
            alt="Kotomiller"
        />

        {/* Ścieżka */}
        <ProductImage
            src="/kotomiller_wampir2.jpg"
            alt="Kotomiller"
        />

        {/*  Zaimportowany obraz */}
        <ProductImage
            src={kotomiller}
            alt="Kotomiller"
        />

        <App /> 

  </StrictMode>,
)
