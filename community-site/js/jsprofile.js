import { db, auth } from "./firebase.js";

import {
doc,
getDoc,
updateDoc,
query,
where,
collection,
onSnapshot
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const profileDiv = document.getElementById("profileInfo");
const postsDiv = document.getElementById("userPosts");
const bioInput = document.getElementById("bio");

let currentUID = null;

auth.onAuthStateChanged(async user => {

if(!user){
location.href="index.html";
return;
}

const urlParams = new URLSearchParams(window.location.search);
currentUID = urlParams.get("uid") || user.uid;

// LOAD USER DATA
let snap = await getDoc(doc(db,"users",currentUID));
let data = snap.data();

profileDiv.innerHTML = `

<img class="profile-avatar" src="${data.avatar || ''}">

<h2>${data.username}</h2>

<p>${data.followers?.length || 0} followers</p>
<p>${data.following?.length || 0} following</p>

`;

bioInput.value = data.bio || "";

// LOAD POSTS
loadPosts(currentUID);

});

// SAVE PROFILE
window.saveProfile = async () => {

let bioText = bioInput.value;

await updateDoc(doc(db,"users",auth.currentUser.uid),{
bio: bioText
});

alert("Profile updated!");

};

// LOAD USER POSTS
function loadPosts(uid){

const q = query(collection(db,"posts"),where("uid","==",uid));

onSnapshot(q,snap=>{

postsDiv.innerHTML="";

snap.forEach(d=>{

let p=d.data();

postsDiv.innerHTML += `

<div class="post">

<p>${p.caption}</p>

${p.type === "video"
? `<video controls src="${p.media}"></video>`
: `<img src="${p.media}">`
}

</div>

`;

});

});

}