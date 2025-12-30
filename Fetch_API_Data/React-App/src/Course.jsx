
import { useState } from 'react';
import T69 from './assets/jananayagan.jpg'

function Course(props){

    // let purchased = false;

    const [purchased, setPurchased] = useState(false);

    function BuyCourse(discount){
        console.log(props.name,"Purchased with",discount,"% discount");
        setPurchased(true);
        console.log("purchased")
    }

    return (
        props.name && <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button onClick={()=> {BuyCourse(20)}}>Book Ticket</button>
            <button onClick={()=> props.delete(props.id)}>Delete</button>
            <p>{purchased ? "Aldready Purchased" : "Get it Now..."}</p>
        </div>
    );
    
}



Course.defaultProps = {
    name: "Thalapathy Movies",
    price: "Price is ...",
    image: T69
}

export default Course