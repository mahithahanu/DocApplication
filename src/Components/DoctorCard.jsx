import react from "react";

function DoctorCard(props){
    console.log(props);
    return(
        <>
        <div style={{border:"2px solid black",borderRadius:"10px",margin:"10px",padding:"30px",fontSize:"14px",width:"300px",height:"300px"}}>
            <h1>Name: {props.name}</h1>
            <h1>Age: {props.age}</h1>
            <h1>Salary: {props.salary}</h1>
            <h1>Gender: {props.gender}</h1>
            <h1>Specialization: {props.specialization}</h1>
        </div>
        </>
    )
}
export default DoctorCard;