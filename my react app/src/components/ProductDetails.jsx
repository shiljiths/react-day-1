import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {
    const {id} = useParams()
    const [prodactdata , setproductData] = useState([])
    useEffect(()=>{
        const fetchData = async ()=>{
            const res =await fetch (`https://dummyjson.com/products/${id}`)
            const data =await res.json()
            setproductData(data)
        }
        fetchData()
    },[])
    console.log(prodactdata);
    
  return (
    <div>
      <h2>product details</h2>
      <p>id:{id}</p>
      <p>brand : {prodactdata.brand}</p>
      <p>description : { prodactdata.description}</p>
    
    </div>
  )
}

export default ProductDetails
