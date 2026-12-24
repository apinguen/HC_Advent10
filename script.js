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
const urlInput = document.getElementById("url");
const addButton = document.getElementById("add");
const formMessage = document.getElementById("message");

const startButton = document.getElementById("start");
const skipButton = document.getElementById("skip");
const startVisualizerButton = document.getElementById("startVisualizer");

let queue = [];
let ready = false;
let started = false;

function getVideoId(url) {
    try {
        const text = url.trim();
        const id = text.split("v=")[1].substring(0,11);
        return id;
    } catch {
        return null;
    }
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