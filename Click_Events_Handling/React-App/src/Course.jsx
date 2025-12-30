
import T69 from './assets/jananayagan.jpg'

function Course(props){

    function BuyCourse(discount){
        console.log(props.name,"Purchased with",discount,"% discount");
    }

    return (
        props.name && <div className="card">
            <img src={props.image} alt="" />
            <h3>{props.name}</h3>
            <p>{props.price}</p>
            <button onClick={(event)=> {BuyCourse(20); console.log(event)}}>Book Ticket</button>
        </div>
    );
    
}



Course.defaultProps = {
    name: "Thalapathy Movies",
    price: "Price is ...",
    image: T69
}

export default Course