import { useState } from "react";
import { useEffect } from "react";
import react from "react";
import DoctorCard from './DoctorCard';

function DisplayDoctorData() {
    let  [data,setData]=useState([]);
  useEffect(()=>{
    fetch("https://api-bdti.onrender.com/doctors")
    .then((res)=>res.json())
    .then(data=>setData(data))
    .catch((err)=>console.log(err))
  },[])
  console.log(data);
  return(
    <>
    {data.map((item)=>{
      return <DoctorCard key={item.id} name={item.name} age={item.age} salary={item.salary} gender={item.gender} specialization={item.specialization} />;
    })}
    </>
  )
}
export default DisplayDoctorData;