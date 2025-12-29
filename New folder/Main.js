let api="https://jfs-ujy1.onrender.com";

async function x(){
    let res=await fetch('${api}/fruits');
    let data=await res.json();
    console.log("\n\t data: "+data);
    console.log("\n\t data.mango: "+JSON.stringify(data));

}
x();