import Course from "./Course";
import T69 from './assets/jananayagan.jpg'
import Leo from './assets/Leo.jpg'
import Master from './assets/Master.jpg'
import { useState , useEffect} from "react";

function CourseList(){
    const [courses, setCourses] = useState( [
        {
            id: 1,
            name: "Jana Nayagan",
            price: 599,
            image: T69,
            rating: 5
        },
        {
            id: 2,
            name: "Leo",
            price: 299,
            image: Leo,
            rating: 5
        },
        {
            id:3,
            name: "Master",
            price: 199,
            image: Master,
            rating: 5
        },
        {
            id: 4,
            name: "Audio Launch",
            price: 9999,
            image: T69,
            rating: 5
        },
    ] );

    const [dummy,setDummy] = useState(true);

    // useEffect(()=>{
    //     console.log('Use Effect Called');  // use effect only called in render in courses
    //     console.log(dummy);
    // },[courses])


     useEffect(()=>{
        fetch('http://localhost:3000/courses')
        .then(response =>{
            console.log(response);
            return response.json()
        }).then(data => setCourses(data))
    },[]);


    function handleDelete(id){
        const newCourses = courses.filter((course)=> course.id != id)
        setCourses(newCourses);
    }

    // courses.sort((x,y)=>y.price-x.price)

    // const vfmCourses = courses.filter((course)=> course.price<500)

    if(!courses){
        return <></>
    }

    const coursesList = courses.map(
        (course) =>
            <Course key={course.id} name={course.name}
            image={course.image}
            price = {course.price} rating={course.rating} delete={handleDelete} id={course.id}/>
    )

    return(
        <>
            {coursesList}
            <button onClick={()=>{setDummy(false)}}>Dummy Button</button>
        </>
    );
}

export default CourseList;
