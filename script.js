// ==========================
// GAME VARIABLES
// ==========================
let currentRoom = 1;
let score = 0;
let progress = 20;



// 5 Minute Timer
let totalTime = 5 * 60;

// Room Attempts
let room1Attempts = Number(localStorage.getItem("room1Attempts")) || 0;
let room2Attempts = 0;
let room3Attempts = 0;
let room4Attempts = 0;
let room5Attempts = 0;

// Maximum Attempts
const room1Max = 5;
const room2Max = 2;
const room3Max = 5;
const room4Max = 2;
const room5Max = 2;

// Vault Lock
let lockUntil = Number(localStorage.getItem("vaultLockUntil")) || 0;

// ==========================
// RANDOM QUESTIONS
// ==========================

// Room 1 Passwords
const passwordData = [

{
password:"Cyber2026",
clue:"Company Name = Cyber | Year = 2026"
},

{
password:"Hacker2026",
clue:"Profession = Hacker | Year = 2026"
},

{
password:"Security123",
clue:"Cyber Topic = Security | Number = 123"
},

{
password:"EscapeRoom",
clue:"Game Name = Escape Room"
},

{
password:"Firewall99",
clue:"Protection System = Firewall | Number = 99"
}

];

// Room 3 Cipher Questions
const cipherQuestions = [
    {cipher:"KHOOR",answer:"HELLO"},
    {cipher:"ZRUOG",answer:"WORLD"},
    {cipher:"FBEFS",answer:"CYBER"},
    {cipher:"IBDLFS",answer:"HACKER"},
    {cipher:"TFDVSJUZ",answer:"SECURITY"}
];

const randomPassword =
passwordData[Math.floor(Math.random() * passwordData.length)];

const randomCipher =
cipherQuestions[Math.floor(Math.random()*cipherQuestions.length)];


window.onload = function () {

    const passwordHint = document.getElementById("passwordHint");
    if (passwordHint) {
        passwordHint.innerHTML =
            "<b>Hint:</b><br>" + randomPassword.clue;
    }

    const cipherText = document.getElementById("cipherText");
    if (cipherText) {
        cipherText.innerHTML = randomCipher.cipher;
    }


    // If lock expired while page was closed, reset attempts
if (lockUntil && Date.now() >= lockUntil) {

    room1Attempts = 0;
    lockUntil = 0;

    localStorage.removeItem("room1Attempts");
    localStorage.removeItem("vaultLockUntil");
}

document.getElementById("room1Attempts").innerHTML =
"Attempts Left : " + (room1Max - room1Attempts) + " / " + room1Max;
    
    

};


// ==========================
// TIMER
// ==========================
const timer=setInterval(()=>{

    let minutes=Math.floor(totalTime/60);
    let seconds=totalTime%60;

    document.getElementById("timer").innerHTML=
    `${minutes}:${seconds<10?"0":""}${seconds}`;

    totalTime--;

    if(totalTime<0){

        clearInterval(timer);

        alert("⏰ Time Up!");

        location.reload();

    }

},1000);

// ==========================
// SCORE
// ==========================
function addScore(){

    score+=20;

    document.getElementById("score").innerHTML=score;

}

function deductScore(){

    score-=3;

    if(score<0)
        score=0;

    document.getElementById("score").innerHTML=score;

}

// ==========================
// ROOM CHANGE
// ==========================
function nextRoom(){

    document.getElementById("room"+currentRoom).classList.remove("active");

    currentRoom++;

    if(currentRoom<=5){

        document.getElementById("room"+currentRoom).classList.add("active");

        document.getElementById("roomNumber").innerHTML=
        currentRoom+" / 5";

        progress+=20;

        document.getElementById("progressBar").style.width=
        progress+"%";

    }
    else{

    clearInterval(timer);

    document.getElementById("winner").classList.add("active");

    document.getElementById("roomNumber").innerHTML="Completed";

    generateCertificate();   // ⭐ THIS IS STEP 3B
}
}
    


// -------------------------
// ROOM 1
// -------------------------
function checkPassword(){
    console.log("Attempts:", room1Attempts);
    console.log("LockUntil:", lockUntil);
    let now = Date.now();

// Lock expired? Reset everything
if (lockUntil && now >= lockUntil) {

    room1Attempts = 0;

    localStorage.removeItem("room1Attempts");
    localStorage.removeItem("vaultLockUntil");

    lockUntil = 0;
}

// Still locked and remove lock use the below function
// localStorage.removeItem("vaultLockUntil");
//localStorage.removeItem("room1Attempts");
//location.reload();


if (now < lockUntil) {

    let remaining = Math.ceil((lockUntil - now) / (1000 * 60 * 60));

    document.getElementById("passwordMessage").innerHTML =
        "<span class='error'>🔒 Vault Locked! Try again after " +
        remaining + " hour(s)</span>";

    return;
}



    let pass = document.getElementById("passwordInput").value.trim();

    if(pass === randomPassword.password){
        room1Attempts = 0;
        localStorage.removeItem("room1Attempts");
        localStorage.removeItem("vaultLockUntil");
        

        document.getElementById("room1Attempts").innerHTML =
        "Attempts Left : 5 / 5";
        

        document.getElementById("passwordMessage").innerHTML =
        "<span class='success'>✔ Correct Password</span>";

        addScore();

        setTimeout(nextRoom,1000);

    }
        else
            {
        room1Attempts++;
        console.log("Before Save:", room1Attempts);
        localStorage.setItem("room1Attempts", room1Attempts);
        console.log("After Save:", localStorage.getItem("room1Attempts"));
        deductScore();

        let left = room1Max - room1Attempts;

        document.getElementById("room1Attempts").innerHTML =
        "Attempts Left : " + left + " / " + room1Max;

        // 🔒 Lock after 5 wrong attempts
        if (room1Attempts >= room1Max) {

    lockUntil = Date.now() + (24 * 60 * 60 * 1000);

    localStorage.setItem("vaultLockUntil", lockUntil);
    localStorage.setItem("room1Attempts", room1Attempts);

    document.getElementById("passwordMessage").innerHTML =
        "<span class='error'>🚫 Vault Locked for 24 Hours</span>";

    document.getElementById("room1Attempts").innerHTML =
        "Attempts Left : 0 / " + room1Max;

    return;
}
        
        

        document.getElementById("passwordMessage").innerHTML =
        "<span class='error'>❌ Wrong Password (-3)</span>";
    }
}

// -------------------------
// ROOM 2
// -------------------------
function checkEmail(option){

    if(option === 2){

        room2Attempts = 0;

        document.getElementById("emailMessage").innerHTML =
        "<span class='success'>✔ Correct Answer</span>";

        addScore();

        setTimeout(nextRoom,1000);

    }else{

        room2Attempts++;

        deductScore();

        let left = room2Max - room2Attempts;

        document.getElementById("room2Attempts").innerHTML =
        "Attempts Left : " + left + " / " + room2Max;

        if(left <= 0){

            document.getElementById("emailMessage").innerHTML =
            "<span class='error'>❌ No Attempts Left!</span>";

            setTimeout(restartGame,1500);

            return;
        }

        document.getElementById("emailMessage").innerHTML =
        "<span class='error'>❌ Wrong Email (-3)</span>";
    }
}


// -------------------------
// ROOM 3
// -------------------------
function checkCipher(){

    let answer = document.getElementById("cipherInput").value.toUpperCase();

    if(answer === randomCipher.answer){

        room3Attempts = 0;

        document.getElementById("cipherMessage").innerHTML =
        "<span class='success'>✔ Correct Cipher</span>";

        addScore();

        setTimeout(nextRoom,1000);

    }else{

        room3Attempts++;

        deductScore();

        let left = room3Max - room3Attempts;

        document.getElementById("room3Attempts").innerHTML =
        "Attempts Left : " + left + " / " + room3Max;

        if(left <= 0){

            document.getElementById("cipherMessage").innerHTML =
            "<span class='error'>❌ No Attempts Left!</span>";

            setTimeout(restartGame,1500);

            return;
        }

        document.getElementById("cipherMessage").innerHTML =
        "<span class='error'>❌ Wrong Answer (-3)</span>";
    }
}


// -------------------------
// ROOM 4
// -------------------------
function checkSQL(option){

    if(option === 2){

        room4Attempts = 0;

        document.getElementById("sqlMessage").innerHTML =
        "<span class='success'>✔ Correct</span>";

        addScore();

        setTimeout(nextRoom,1000);

    }else{

        room4Attempts++;

        deductScore();

        let left = room4Max - room4Attempts;

        document.getElementById("room4Attempts").innerHTML =
        "Attempts Left : " + left + " / " + room4Max;

        if(left <= 0){

            document.getElementById("sqlMessage").innerHTML =
            "<span class='error'>❌ No Attempts Left!</span>";

            setTimeout(restartGame,1500);

            return;
        }

        document.getElementById("sqlMessage").innerHTML =
        "<span class='error'>❌ Wrong Answer (-3)</span>";
    }
}
// -------------------------
// ROOM 5
// -------------------------
  function checkQuiz(option){

    if(option === 2){

        room5Attempts = 0;

        document.getElementById("quizMessage").innerHTML =
        "<span class='success'>✔ Correct Answer</span>";

        addScore();

        setTimeout(nextRoom,1000);

    }else{

        room5Attempts++;

        deductScore();

        let left = room5Max - room5Attempts;

        document.getElementById("room5Attempts").innerHTML =
        "Attempts Left : " + left + " / " + room5Max;

        if(left <= 0){

            document.getElementById("quizMessage").innerHTML =
            "<span class='error'>❌ No Attempts Left!</span>";

            setTimeout(restartGame,1500);

            return;
        }

        document.getElementById("quizMessage").innerHTML =
        "<span class='error'>❌ Wrong Answer (-3)</span>";
    }
}

function generateCertificate(){

    let name = prompt("Enter Your Name:");

    if(!name) name = "Player";

    document.getElementById("certName").innerText = name;
    document.getElementById("certScore").innerText = score;

    let rank = "";

    if(score >= 100) rank = "Cyber Legend";
    else if(score >= 80) rank = "Elite Defender";
    else if(score >= 60) rank = "Cyber Expert";
    else if(score >= 40) rank = "Analyst";
    else rank = "Rookie";

    document.getElementById("certRank").innerText = rank;

    // IMPORTANT: show certificate BEFORE download
    let cert = document.getElementById("certificate");
    cert.style.display = "block";

    document.getElementById("downloadCert").style.display = "block";
}
function downloadCertificate(){

    let cert = document.querySelector("#certBox");

    // make sure it is visible before capture
    cert.style.display = "block";

    setTimeout(() => {

        html2canvas(cert).then(canvas => {

            let link = document.createElement("a");
            link.download = "Cyber_Certificate.png";
            link.href = canvas.toDataURL("image/png");
            link.click();

        });

    }, 500);

}


// -------------------------
// RESTART  
// -------------------------
function restartGame(){

    
    location.reload();

}
