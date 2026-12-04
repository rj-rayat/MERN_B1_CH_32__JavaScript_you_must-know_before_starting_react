const course =[
    {title: "Web Design", duration: "6 Month", price:7000},
    {title: "Web Development", duration: "8 Month", price:10500},
    {title: "Office Application", duration: "3 Month", price:3500},
    {title: "Graphic Design", duration: "3 Month", price:5000},
    {title: "Digital Marketing", duration: "3 Month", price:4500}
]


course.map(element => {
    console.log(element.price);
})

const courses = course.filter (element => element.price < 5000);
courses.map(element => {
    console.log(element.title);
})

const findCourse = course.find(element => element.price == 5000);
console.log(findCourse.title)