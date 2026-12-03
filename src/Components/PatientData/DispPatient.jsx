import { useState } from "react";
import { useEffect } from "react";
import react from "react";
import PatientCard from './PatientCard';

function DisplayPatientData() {
    let  [data,setData]=useState([]);
  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then((res)=>res.json())
    .then(data=>setData(data))
    .catch((err)=>console.log(err))
  },[])
  console.log(data);
  return(
    <>
    {data.map((item)=>{
      return <PatientCard key={item.id} title={item.title} price={item.price} description={item.description} category={item.category} image={item.image} rating={item.rating.rate} count={item.rating.count} />;
    })}
    </>
  )
}
export default DisplayPatientData;