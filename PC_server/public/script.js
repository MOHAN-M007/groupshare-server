const socket = io();
let room = "";

function join() {
    room = roomInput.value;
    socket.emit("join", room);
    chat.style.display = "block";
}

function send() {
    socket.emit("message", { room, msg: msg.value });
}

socket.on("message", m => {
    const li = document.createElement("li");
    li.textContent = m;
    list.appendChild(li);
});

function sendFile() {
    const file = document.getElementById("file").files[0];
    const reader = new FileReader();

    reader.onload = () => {
        socket.emit("file", {
            room,
            name: file.name,
            data: reader.result
        });
    };
    reader.readAsDataURL(file);
}

socket.on("file", f => {
    const a = document.createElement("a");
    a.href = f.data;
    a.download = f.name;
    a.textContent = "Download " + f.name;
    list.appendChild(a);
});
