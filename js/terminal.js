const terminal = document.getElementById("terminal");
const mainContent = document.getElementById("mainContent");

const messages = [
    "Initializing Cyber Carnival System...",
    "Loading Security Modules...",
    "Bypassing Weak Password Protocol...",
    "Access Granted.",
];

let i = 0;

function typeMessage(text, callback){
    let index = 0;
    let interval = setInterval(()=>{
        terminal.innerHTML += text[index];
        index++;
        if(index === text.length){
            clearInterval(interval);
            terminal.innerHTML += "<br>";
            setTimeout(callback, 500);
        }
    }, 50);
}

function startTerminal(){
    if(i < messages.length){
        typeMessage(messages[i], ()=>{
            i++;
            startTerminal();
        });
    } else {
        setTimeout(()=>{
            terminal.style.display = "none";
            mainContent.classList.remove("hidden");
        }, 1000);
    }
}

startTerminal();