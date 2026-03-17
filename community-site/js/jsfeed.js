import { db, auth } from "./firebase.js";

import {
collection,
query,
orderBy,
limit,
onSnapshot,
doc,
updateDoc,
arrayUnion,
addDoc,
deleteDoc,
startAfter,
getDocs
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

let postsDiv = document.getElementById("posts");

let lastVisible = null;
let loading = false;

// 🔥 INITIAL LOAD
loadPosts();

// 🔥 LOAD POSTS FUNCTION
async function loadPosts() {

if(loading) return;
loading = true;

let q;

if(lastVisible){

q = query(
collection(db,"posts"),
orderBy("time","desc"),
startAfter(lastVisible),
limit(5)
);

} else {

q = query(
collection(db,"posts"),
orderBy("time","desc"),
limit(5)
);

}

const snap = await getDocs(q);

if(snap.docs.length > 0){
lastVisible = snap.docs[snap.docs.length - 1];
}

snap.forEach(d => renderPost(d));

loading = false;

}

// 🔥 REAL-TIME LISTENER (NEW POSTS APPEAR)
const realTimeQuery = query(
collection(db,"posts"),
orderBy("time","desc"),
limit(1)
);

onSnapshot(realTimeQuery, snap => {

snap.forEach(d => {

let existing = document.getElementById("post-"+d.id);

if(!existing){
renderPost(d, true);
}

});

});

// 🔥 RENDER POST
function renderPost(docSnap, prepend=false){

let p = docSnap.data();

let postHTML = document.createElement("div");
postHTML.className = "post";
postHTML.id = "post-"+docSnap.id;

postHTML.innerHTML = `

<p>${p.caption || ""}</p>

${p.type === "video" 
? `<video controls src="${p.media}"></video>` 
: `<img src="${p.media}">`
}

<br>

<button onclick="likePost('${docSnap.id}','${p.uid}')">
❤️ ${p.likes?.length || 0}
</button>

<button onclick="deletePost('${docSnap.id}')">
🗑 Delete
</button>

<div>
<input id="comment-${docSnap.id}" placeholder="Add comment">
<button onclick="addComment('${docSnap.id}')">Post</button>
</div>

`;

if(prepend){
postsDiv.prepend(postHTML);
} else {
postsDiv.appendChild(postHTML);
}

}

// 🔥 LIKE POST
window.likePost = async (postId, owner) => {

await updateDoc(doc(db,"posts",postId),{
likes: arrayUnion(auth.currentUser.uid)
});

// add notification
await addDoc(collection(db,"notifications"),{
to: owner,
from: auth.currentUser.uid,
type: "like",
postId: postId,
time: Date.now()
});

};

// 🔥 ADD COMMENT
window.addComment = async (postId) => {

let input = document.getElementById("comment-"+postId);
let text = input.value;

if(!text) return;

await addDoc(collection(db,"comments"),{
postId: postId,
uid: auth.currentUser.uid,
text: text,
time: Date.now()
});

// notify owner
await addDoc(collection(db,"notifications"),{
to: auth.currentUser.uid,
from: auth.currentUser.uid,
type: "comment",
postId: postId,
time: Date.now()
});

input.value = "";

};

// 🔥 DELETE POST
window.deletePost = async (postId) => {

await deleteDoc(doc(db,"posts",postId));

let el = document.getElementById("post-"+postId);
if(el) el.remove();

};

// 🔥 INFINITE SCROLL
window.addEventListener("scroll", () => {

if(window.innerHeight + window.scrollY >= document.body.offsetHeight - 200){

loadPosts();

}

});