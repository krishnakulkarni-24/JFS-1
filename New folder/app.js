let api="https://jfs-ujy1.onrender.com"
//let output=document.getElementById("o");

function x(){
fetch(api)
    .then(res=>res.json())
    .then((d)=>{
        console.log(d);
        output.innerHTML=JSON.stringify(d.mango,null,2);
    });
}