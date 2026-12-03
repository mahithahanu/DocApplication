import react from "react";

function PatientCard(props){
    console.log(props);
    return(
        <>
        <div>
            <h1>Name: {props.title}</h1>
            <h1>Age: {props.price}</h1>
            <h1>Salary: {props.description}</h1>
            <h1>Gender: {props.category}</h1>
            <h1>Rating: {props.rating}</h1>
            <h1>how many Ratings: {props.count}</h1>
            <img src={props.image} alt={props.title} />
            <hr/>
        </div>
        </>
    )
}
export default PatientCard;