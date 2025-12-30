
import T69 from './assets/jananayagan.jpg'

function Course(props){

        return (
            props.name && <div className="card">
                <img src={props.image} alt="" />
                <h3>{props.name}</h3>
                <p>{props.price}</p>
                <span>{props.rating}</span>
            </div>
        );
    
}



Course.defaultProps = {
    name: "Thalapathy Movies",
    price: "Price is ...",
    image: T69
}

export default Course