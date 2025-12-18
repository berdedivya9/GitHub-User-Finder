let form=document.querySelector(".form-control");
let userName=document.querySelector("#name");
let section=document.querySelector(".display-content");

form.addEventListener("submit",(e)=>{
    e.preventDefault();
    let userValue=userName.value;
    fetchData(userValue);
});

async function fetchData(user) {
    try{
        let data=await window.fetch("https://api.github.com/users/" +user)
        let finalData=await data.json();
        if(finalData.status=="404") alert("data not found");
        else{
            let{  name,avatar_url,html_url,bio,company,location,id }=finalData;

            section.innerHTML=`
            <img src=${avatar_url} alt=${id}>
            <h1>name:${name}</h1>
            <h2>bio:${bio}</h2>
            <h2>company:${company}</h2>
            <h2>location:${location}</h2>
            <a href=${html_url}>See details</a>
            `;
        }
    }catch(error){
            console.log(error)
        }
    
}