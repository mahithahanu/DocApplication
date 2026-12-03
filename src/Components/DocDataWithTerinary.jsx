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
    {data.length>0?(data.map((d)=>(
        <DoctorCard key={d.id} name={d.name} age={d.age} salary={d.salary} gender={d.gender} specialization={d.specialization}/>
    ))):(<h1>Details Loading...</h1>)}
    </>
  )
}
export default DisplayDoctorData;