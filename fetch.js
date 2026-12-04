fetch("link")
.then(res => res.json())
.then(data => console.log(data))


const getData = async ()=>{
    const res = await fetch('link')
    const data = await res.json();
    return data;
}