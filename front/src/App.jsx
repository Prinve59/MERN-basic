import { useEffect, useState } from 'react'
import axios from "axios"
import './App.css'
import { motion } from 'framer-motion' // Add framer-motion for animations

function App() {
  const [products, setproducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{
    const fetchData=async()=>{
      try {
        const response = await axios.get("http://localhost:3000/api/products");
        setproducts(response.data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }
    }
    fetchData();
  },[]); // Remove products dependency to prevent infinite loop

  return (
    <>
      <motion.h1
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        Online Store
      </motion.h1>

      {loading ? (
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          className="loader"
        >
          Loading...
        </motion.div>
      ) : (
        <motion.div
          className="products-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          {products.map((product, index) => {
            return (
              <motion.div
                className="product-card"
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0px 5px 15px rgba(0,0,0,0.1)"
                }}
              >
                <h2>{product.title}</h2>
                <motion.img 
                  src={product.image} 
                  alt={product.title}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.3 }}
                />
                <p className="price">${product.price}</p>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="buy-button"
                >
                  Add to Cart
                </motion.button>
              </motion.div>
            )
          })}
        </motion.div>
      )}
    </>
  );
}


export default App
