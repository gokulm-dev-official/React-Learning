import Course from "./Course";
import T69 from './assets/jananayagan.jpg'
import Leo from './assets/Leo.jpg'
import Master from './assets/Master.jpg'

function CourseList(){
    const courses = [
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
    ]

    // courses.sort((x,y)=>y.price-x.price)

    // const vfmCourses = courses.filter((course)=> course.price<500)

    const coursesList = courses.map(
        (course, index) =>
            <Course key={index} name={course.name}
            image={course.image}
            price = {course.price} rating={course.rating}/>
    )

    return(
        <>
            {coursesList}
        </>
    );
}

export default CourseList;
