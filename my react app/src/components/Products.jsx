import React , { useState }from 'react'
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Products = () => {
    const[data , setData] = useState([])
    const [loding , setLoading ] = useState(false)
    const navigate = useNavigate()

// Promise with fetch api

    // useEffect(()=>{
    //     fetch ('https://dummyjson.com/products')
    //     .then((res)=> res.json())
    //     .then((result) =>
    // //     setData(result.products)
    //   )
    // },[])

// async , await with fetch api
    useEffect(()=>{
      setLoading(true)
    try{
      const fetchData = async()=>{
      const res = await fetch ("https://dummyjson.com/products")
      const data = await res.json()
      setData(data.products)
      setLoading(false)
      }
    
      fetchData()
    }catch(error) {
      console.log("server Error : " , error);
      
    }
    },[])
  return (
    <div>
      <h1>Product list</h1>
      {loding &&  <h1>Loading....</h1>}
      <ul>
        {data.map((item) =>(
          <li key={item.id}>
            <p>{item.title}</p>
            <p>{item.description}</p>
            <button onClick={()=> navigate(`/products/${item.id}`)}>view details</button>

            <hr />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Products;
