function addPost() {

const user =
document.getElementById(
"username"
).value;

const text =
document.getElementById(
"post"
).value;

if (!user || !text) {
alert("Enter details");
return;
}

localStorage.setItem(
"profileName",
user
);

const posts =
JSON.parse(
localStorage.getItem(
"posts"
)
) || [];

posts.unshift({
user,
text,
likes:0,
comments:[]
});

localStorage.setItem(
"posts",
JSON.stringify(
posts
)
);

document.getElementById(
"post"
).value = "";

show();

}

function like(index){

const posts =
JSON.parse(
localStorage.getItem(
"posts"
)
);

posts[index].likes++;

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

show();

}

function comment(index){

const msg =
prompt(
"Write Comment"
);

if(!msg)
return;

const posts =
JSON.parse(
localStorage.getItem(
"posts"
)
);

posts[index]
.comments
.push(
msg
);

localStorage.setItem(
"posts",
JSON.stringify(
posts
)
);

show();

}

function remove(index){

const posts =
JSON.parse(
localStorage.getItem(
"posts"
)
);

posts.splice(
index,
1
);

localStorage.setItem(
"posts",
JSON.stringify(
posts
)
);

show();

}

function openProfile(){

window.location =
"profile.html";

}

function show(){

const posts =
JSON.parse(
localStorage.getItem(
"posts"
)
) || [];

const area =
document.getElementById(
"posts"
);

area.innerHTML = "";

posts.forEach(
(
post,
index
)=>{

area.innerHTML += `

<div
style="
background:white;
padding:20px;
margin-top:20px;
border-radius:10px;
"

>

<h3>
${post.user}
</h3>

<p>
${post.text}
</p>

<button onclick="like(${index})">
❤️ ${post.likes}
</button>

<button onclick="comment(${index})">
💬 ${post.comments.length}
</button>

<button onclick="remove(${index})">
🗑 Delete
</button>

<div>

${post.comments
.map(
c=>
`<p>${c}</p>`
)
.join("")}

</div>

</div>

`;

}

);

}

show();