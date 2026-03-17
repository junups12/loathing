import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js";

window.signup = async () => {

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let username = document.getElementById("username").value;

let cred = await createUserWithEmailAndPassword(auth,email,password);

await setDoc(doc(db,"users",cred.user.uid),{
username:username,
followers:[],
following:[],
avatar:"",
created:Date.now()
});

location.href="feed.html";
}

window.login = async () => {

let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

await signInWithEmailAndPassword(auth,email,password);

location.href="feed.html";

}