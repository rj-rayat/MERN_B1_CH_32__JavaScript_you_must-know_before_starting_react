const course =[
    {title: "Web Design", duration: "6 Month", price:7000},
    {title: "Web Development", duration: "8 Month", price:10500},
    {title: "Office Application", duration: "3 Month", price:3500},
    {title: "Graphic Design", duration: "3 Month", price:5000},
    {title: "Digital Marketing", duration: "3 Month", price:4500, rating:5}
]

const json = JSON.stringify(course);
console.log(json);
const object = JSON.parse(json);
console.log(object)