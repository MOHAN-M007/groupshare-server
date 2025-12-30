const socket = io();
let roomCode = "";
let selectedFile = null;

/* GROUP CODE LOGIC */
function createGroup() {
  socket.emit("create-room");
}

socket.on("room-created", room => {
  roomCode = room;
  alert("Your Group Code: " + room);
  startChat();
});

function joinGroup() {
  roomCode = roomInput.value;
  if (!roomCode) return alert("Enter group code");
  socket.emit("join-room", roomCode);
  startChat();
}

function startChat() {
  joinBox.style.display = "none";
  chatBox.style.display = "block";
  roomTitle.innerText = "Group Code: " + roomCode;
}

/* CHAT */
function sendMessage() {
  socket.emit("message", { room: roomCode, msg: msg.value });
  msg.value = "";
}

socket.on("message", data => {
  const li = document.createElement("li");
  li.textContent = data.msg;
  messages.appendChild(li);
});

/* UPLOAD MODAL */
function openUpload() {
  uploadModal.style.display = "block";
}

function closeUpload() {
  uploadModal.style.display = "none";
}

function browseFile() {
  fileInput.click();
}

fileInput.onchange = () => {
  selectedFile = fileInput.files[0];
  fileName.value = selectedFile.name;
};

function clearUpload() {
  selectedFile = null;
  fileInput.value = "";
  fileName.value = "";
}

function startUpload() {
  if (!selectedFile) return alert("Select a file");

  const reader = new FileReader();
  reader.onload = () => {
    socket.emit("file", {
      room: roomCode,
      name: selectedFile.name,
      data: reader.result
    });
    closeUpload();
  };
  reader.readAsDataURL(selectedFile);
}

/* RECEIVE FILE */
socket.on("file", file => {
  const a = document.createElement("a");
  a.href = file.data;
  a.download = file.name;
  a.textContent = "📁 Download " + file.name;
  messages.appendChild(a);
});
