function postAnnouncement(){
    let message = document.getElementById("messageInput").value;

    if(message.trim() === ""){
        document.getElementById("outputBox").innerText = "Please enter a message.";
    } else {
        document.getElementById("outputBox").innerText = message;
    }
}