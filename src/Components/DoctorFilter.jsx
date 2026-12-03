import { useState } from "react";
import { useEffect } from "react";
import react from "react";
import DoctorCard from './DoctorCard';

function FilterDoctorData() {
    let  [data,setData]=useState([]);
    let [searchData,setSearchData]=useState("");
  useEffect(()=>{
    fetch("https://api-bdti.onrender.com/doctors")
    .then((res)=>res.json())
    .then(data=>setData(data))
    .catch((err)=>console.log(err))
  },[])
  console.log(data);
  let filterData=data.filter((d)=>{
    return d.name.toLowerCase().includes(searchData.toLowerCase())
  })

  let container={
    display:"flex",
    flexWrap:"wrap",
    justifyContent:"space-around",
  }
  return(
    <>
    <center>
      {/* <label>search for doctor</label> */}
      <input type="text" name="search" id="search" onChange={(e)=>{
        setSearchData(e.target.value)}} style={{border:"1px solid black", width:"120px",height:"30px",margin:"10px"}} placeholder="Search for doctor..."/>
    </center>
    <div style={container}>
    {filterData.length>0?(filterData.map((d)=>(
        <DoctorCard key={d.id} name={d.name} age={d.age} salary={d.salary} gender={d.gender} specialization={d.specialization}/>
    ))):(<h1>Doctor not found</h1>)}
    </div>
    </>
  )
}
export default FilterDoctorData;