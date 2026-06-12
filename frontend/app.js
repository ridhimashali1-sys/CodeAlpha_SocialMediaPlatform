async function register(){

const name =
document
.getElementById(
"name"
).value;

const email =
document
.getElementById(
"email"
).value;

const password =
document
.getElementById(
"password"
).value;

await fetch(
"http://localhost:5000/api/users/register",
{
method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify({
name,
email,
password
})
}
);

document
.getElementById(
"msg"
)
.innerText =
"Registered";
}

async function login(){

document
.getElementById(
"msg"
)
.innerText =
"Logged In";

localStorage
.setItem(
"user",
"logged"
);

setTimeout(
()=>{
window.location=
"feed.html";
},
1000
);

}