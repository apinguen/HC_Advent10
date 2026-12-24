import { getDataBase, ref, push, remove, onValue } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";

const firebaseConfig = {

  apiKey: "AIzaSyDg_q2vL6x9ypaHeZt-YonVl13M3OZAX0Q",

  authDomain: "fireplace-622eb.firebaseapp.com",

  databaseURL: "https://fireplace-622eb-default-rtdb.firebaseio.com",

  projectId: "fireplace-622eb",

  storageBucket: "fireplace-622eb.firebasestorage.app",

  messagingSenderId: "323912107445",

  appId: "1:323912107445:web:11c338c7e3ee968e6485fc"

};

firebase.initializeApp(firebaseConfig);
const queueRef = firebase.database().ref("queue");

const form = document.getElementById("form");
const fileInput = document.getElementById("file");
const uploadButton = document.getElementById("upload");
const formMessage = document.getElementById("message");

const startButton = document.getElementById("start");

function play() {

}

form.onsubmit = async e => {
    const id = getVideoId(urlInput.value);
    if (id == null) {
        formMessage.textContent = "Not a valid url";
        return;
    }

    try {
        await push(queueRef, id);
        urlInput.value = "";
        formMessage.textContent = "Added link";
    } catch (err) {
        formMessage.textContent = "Couldn't add: " + err.message;
        alert(err.message);
    }
};