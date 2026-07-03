const API = "http://localhost:3000";

async function addUser(){

    const name = document.getElementById("name").value;

    const email = document.getElementById("email").value;

    const response = await fetch(`${API}/users`,{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            name,
            email
        })

    });

    const data = await response.json();

    alert(data.success ? "User Added" : data.error);

}

async function loadUsers(){

    const response = await fetch(`${API}/users`);

    const data = await response.json();

    const ul=document.getElementById("users");

    ul.innerHTML="";

    data.users.forEach(user=>{

        ul.innerHTML+=`
            <li>
                ${user.id} -
                ${user.name}
                (${user.email})
            </li>
        `;

    });

}
