import { db, auth } from "./firebase.js";
import { addDoc, collection } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.comment = async(postId)=>{

let text=document.getElementById("commentText"+postId).value;

if(!text) return;

await addDoc(collection(db,"comments"),{

postId:postId,
uid:auth.currentUser.uid,
text:text,
time:Date.now()

});

}