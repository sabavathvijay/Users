const container = document.querySelector(".container");

async function fetchUsers() {
    const res = await fetch("https://useradmin-ox3m.onrender.com/User",{
        method:"GET"
    })
    
    try {

        if(!res.ok){
            throw Error("Cannot Fetch Users..!")
        }
        
 let        data = await res.json();


        showUsers(data)

    } catch (error) {
        
    }
}

function showUsers(users){

    users.forEach(user => {

        let card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML=`
        <h2>Name : ${user.name}</h2>
         <img src=' ${user.image}' >
        
        `
        card.style.border="solid 2px"
        card.style.margin=" 2px"
        container.appendChild(card)
        
    });


}






addEventListener("DOMContentLoaded",fetchUsers)