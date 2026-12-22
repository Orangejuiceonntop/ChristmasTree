firebase.initializeApp(firebaseConfig);
const notebook = firebase.database().ref("gifts");

const firebaseConfig = {
  apiKey: "AIzaSyAbSUoTKNKFb4SwF5MkSyqEYny4U44EoxM",
  authDomain: "christmastree-24bc2.firebaseapp.com",
  databaseURL: "https://christmastree-24bc2-default-rtdb.firebaseio.com",
  projectId: "christmastree-24bc2",
  appId: "1:501317118346:web:c69508ca7d6a14d534c073"
};

const tree = document.getElementById("tree");
const count = document.getElementById("count");
const hint = document.getElementById("hint");
const hangButton = document.getElementById("hangButton");
const cancelButton = document.getElementById("cancelButton");

const writeBox = document.getElementById("writeBox");
const form = document.getElementById("form");
const nameInput = document.getElementById("nameInput");
const messageInput = document.getElementById("messageInput");
const formCancel = document.getElementById("formCancel");
 
const readBox = document.getElementById("readBox");
const readGift = document.getElementById("readGift");
const readMessage = document.getElementById("readMessage");
const readName = document.getElementById("readName");
const closeButton = document.getElementById("closeButton");

let tapX = 0;
let tapY = 0;
let giftCount = 0;
let placing = false;