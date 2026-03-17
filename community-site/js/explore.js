import { db, auth } from "./firebase.js";
import { collection, query, getDocs, doc, updateDoc, arrayUnion } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const search = document.getElementById("search");
const results = document.getElementById("results");

search.addEventListener("keyup", async () => {

let text = search.value.toLowerCase();

results.innerHTML = "";

if(text.length < 2) return;

const q = query(collection(db,"users"));

const snap = await getDocs(q);

snap.forEach(d => {

let u = d.data();

if(u.username.toLowerCase().includes(text)){

results.innerHTML += `
<div class="post">

<p>${u.username}</p>

<button onclick="followUser('${d.id}')">Follow</button>

<button onclick="viewProfile('${d.id}')">View Profile</button>

</div>
`;

}

});

});

window.followUser = async(uid) => {

await updateDoc(doc(db,"users",auth.currentUser.uid),{
following: arrayUnion(uid)
});

}

window.viewProfile = (uid) => {

location.href = "profile.html?uid=" + uid;

}