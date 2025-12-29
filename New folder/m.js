let op=document.getElementById()

async function getfibo() {
    const number=document.getElementById('num').value;
    let d={
        mthod: "GET",
        Headers: {
            "X-Number":number, //send number as header
        },
    };

    const response=await fetch("http://localhost:3000/fibo",d);
    const result=await response.json();
    console.log(result);
    op.innerText=JSON.stringify(result,null,2);
}