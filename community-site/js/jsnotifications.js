import { db, auth } from "./firebase.js";
import { collection, query, where, onSnapshot } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

const notifDiv=document.getElementById("notifications");

auth.onAuthStateChanged(user=>{

if(!user){
location.href="index.html";
return;
}

const q=query(collection(db,"notifications"),where("to","==",user.uid));

onSnapshot(q,snap=>{

notifDiv.innerHTML="";

snap.forEach(doc=>{

let n=doc.data();

notifDiv.innerHTML+=`

<div class="post">

<p>${n.type} notification</p>

</div>

`;

});

});

});