import Course from "./Course";
import T69 from './assets/jananayagan.jpg'
import Leo from './assets/Leo.jpg'
import Master from './assets/Master.jpg'

function CourseList(){
    const courses = [
        {
            name: "Jana Nayagan",
            price: "$599",
            image: T69,
            rating: 5
        },
        {
            name: "Leo",
            price: "$299",
            image: Leo,
            rating: 5
        },
        {
            name: "Master",
            price: "$199",
            image: Master,
            rating: 5
        },
        {
            name: "Audio Launch",
            price: "$9999",
            image: T69,
            rating: 5
        },
    ]

    const coursesList = courses.map(
        (course) =>
            <Course name={course.name}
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
