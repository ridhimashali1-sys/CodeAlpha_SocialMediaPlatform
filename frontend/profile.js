function load(){

const user =

localStorage.getItem(
"profileName"
)

||

"Guest";

document
.getElementById(
"name"
)
.innerText =
user;

document
.getElementById(
"followers"
)
.innerText =

localStorage.getItem(
"followers"
)

||

0;

document
.getElementById(
"following"
)
.innerText =

localStorage.getItem(
"following"
)

||

0;

}

function follow(){

let followers =

Number(

localStorage.getItem(
"followers"
)

||

0

);

followers++;

localStorage.setItem(
"followers",
followers
);

load();

}

function unfollow(){

let followers =

Number(

localStorage.getItem(
"followers"
)

||

0

);

if(
followers>0
){

followers--;

}

localStorage.setItem(
"followers",
followers
);

load();

}

function logout(){

localStorage.removeItem(
"user"
);

window.location =
"index.html";

}

load();