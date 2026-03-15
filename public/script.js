// Request notification permission
if (Notification.permission !== "granted") {
    Notification.requestPermission();
}
if (document.hidden) {
    showNotification(data.user, data.text);
}

const msgSound = document.getElementById("msgSound");
const socket = io();

let username = prompt("Enter your username");

socket.emit("user joined", username);

const form = document.getElementById("form");
const input = document.getElementById("input");
const messages = document.getElementById("messages");
const fileInput = document.getElementById("fileInput");

function showNotification(user, message){

    if (Notification.permission === "granted"){

        new Notification(user + " says:", {
            body: message,
            
        });

    }

}

/* Send message */

form.addEventListener("submit", function(e){
    e.preventDefault();

    if(input.value){

        socket.emit("chat message", input.value);

        input.value="";
    }
});

/* Receive message */

socket.on("chat message", function(data){

    const item = document.createElement("li");

    item.innerHTML = "<b>" + data.user + ":</b> " + data.text;

    messages.appendChild(item);

    messages.scrollTop = messages.scrollHeight;

    msgSound.play();

    // show desktop notification
    showNotification(data.user, data.text);

});

/* Image upload */

fileInput.addEventListener("change", function(){

    const file = fileInput.files[0];

    const reader = new FileReader();

    reader.onload = function(){

        socket.emit("image", reader.result);

    };

    reader.readAsDataURL(file);

});

const attachBtn = document.getElementById("attachBtn");

attachBtn.addEventListener("click", () => {
    fileInput.click();
});

/* Receive image */

socket.on("image", (data)=>{

    const item = document.createElement("li");

    const img = document.createElement("img");

    img.src = data;
    img.style.maxWidth = "200px";

    item.appendChild(img);

    messages.appendChild(item);

    msgSound.play();   // 🔔 sound for image message
});

if ("serviceWorker" in navigator) {

navigator.serviceWorker.register("/service-worker.js")
.then(() => console.log("Service Worker Registered"));

}

