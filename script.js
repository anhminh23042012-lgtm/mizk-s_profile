const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const intro = document.getElementById("intro");
const bgVideo = document.getElementById("bg-video");
intro.addEventListener("click", () => {
    intro.classList.add("hide");
    bgVideo.play();
    audio.play();
    playBtn.innerHTML =
    '<i class="fa-solid fa-pause"></i>';
});
playBtn.addEventListener("click", () => {
    if(audio.paused){
        audio.play();
        playBtn.innerHTML =
        '<i class="fa-solid fa-pause"></i>';
    }else{
        audio.pause();
        playBtn.innerHTML =
        '<i class="fa-solid fa-play"></i>';
    }
});
audio.addEventListener("timeupdate",()=>{
    if(audio.duration){
        progress.value =
        (audio.currentTime / audio.duration) * 100;
    }
});
progress.addEventListener("input",()=>{
    if(audio.duration){
        audio.currentTime =
        (progress.value / 100) * audio.duration;
    }
});
audio.volume = 0.4;
volume.addEventListener("input",()=>{
    audio.volume = volume.value / 100;
});
audio.addEventListener("ended",()=>{
    playBtn.innerHTML =
    '<i class="fa-solid fa-play"></i>';
});
import { initializeApp } 
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
getDatabase,
ref,
set,
remove,
onDisconnect,
onValue,
serverTimestamp,
runTransaction
}
from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";
const firebaseConfig = {
apiKey: "AIzaSyBDSJ05dCRWv93qwnknJpzHkNDBf0DkTzk",
authDomain: "mizkproject.firebaseapp.com",
databaseURL:"https://mizkproject-default-rtdb.asia-southeast1.firebasedatabase.app",
projectId: "mizkproject",
storageBucket:"mizkproject.firebasestorage.app",
messagingSenderId:"519166754874",
appId:"1:519166754874:web:725ff001f32214ee613503"
};
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const userID =
Date.now() + "_" + Math.random()
.toString(36)
.substring(2);
const userRef =
ref(db,"online/" + userID);
set(userRef,{
online:true,
time:serverTimestamp()
});
onDisconnect(userRef).remove();
const onlineCount =
document.getElementById("online-count");
const onlineRef =
ref(db,"online");
onValue(onlineRef,(snapshot)=>{
let count = snapshot.size;
if(onlineCount){
onlineCount.innerText = count;
}
});
const visitCount =
document.getElementById("visit-count");
const visitsRef =
ref(db,"visits");
runTransaction(visitsRef,(current)=>{
    return (current || 0) + 1;
});
onValue(visitsRef,(snapshot)=>{
if(visitCount){
visitCount.innerText =
snapshot.val() || 0;
}
});