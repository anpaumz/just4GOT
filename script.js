
const title = document.getElementById("title");
const buttons = document.getElementById("buttons");
const timer = document.getElementById("timer");
const feedback = document.getElementById("feedback");

let countdown;
let sequenceTimeout;

// ล้างตัวจับเวลาและข้อความที่รออยู่
function clearTimers() {
    clearInterval(countdown);
    clearTimeout(sequenceTimeout);
}

// สร้างปุ่ม
function createButton(id, text, action, runaway = false) {
    const btn = document.createElement("button");

    btn.id = id;
    btn.textContent = text;

    if (runaway) {
        btn.addEventListener("pointerenter", moveButton);
        btn.addEventListener("touchstart", (e) => {
            e.preventDefault();
            moveButton(e);
        });
    } else {
        btn.addEventListener("click", action);
    }

    return btn;
}

// ทำให้ปุ่มวิ่งหนี
function moveButton(event) {
    const btn = event.currentTarget;

    const padding = 15;
    const maxX = Math.max(
        padding,
        window.innerWidth - btn.offsetWidth - padding
    );
    const maxY = Math.max(
        padding,
        window.innerHeight - btn.offsetHeight - padding
    );

    const x = padding + Math.random() * (maxX - padding);
    const y = padding + Math.random() * (maxY - padding);

    btn.classList.add("runaway");
    btn.style.left = x + "px";
    btn.style.top = y + "px";
}

// หน้าเริ่มต้น
function startPage() {
    clearTimers();

    title.textContent = "Can i ask you something?";
    timer.textContent = "";
    feedback.textContent = "";

    buttons.innerHTML = "";

    buttons.appendChild(
        createButton("nextBtn", "Next", question1)
    );
}

// คำถามที่ 1
function question1() {
    clearTimers();

    title.textContent = "You have feelings for me,Don't you?";
    feedback.textContent = "";
    timer.textContent = "";

    buttons.innerHTML = "";

    buttons.appendChild(
        createButton("yesBtn", "YES", answer1)
    );

    buttons.appendChild(
        createButton("noBtn", "NO", null, true)
    );
}

// คำตอบที่ 1
function answer1() {
    clearTimers();

    title.textContent = "I knew it!";
    buttons.innerHTML = "";
    timer.textContent = "";

    sequenceTimeout = setTimeout(question2, 5000);
}

// คำถามที่ 2
function question2() {
    clearTimers();

    title.textContent =
        "How in love with me are you right now, in percentage?";

    buttons.innerHTML = "";
    feedback.textContent = "";
    timer.textContent = "";

    buttons.appendChild(
        createButton("option50", "50%", null, true)
    );

    buttons.appendChild(
        createButton("option100", "100%", null, true)
    );

    buttons.appendChild(
        createButton("option1000", "1000%", answer2)
    );
}

// คำตอบที่ 2
function answer2() {
    clearTimers();

    title.textContent = "That much, huh?";
    buttons.innerHTML = "";

    sequenceTimeout = setTimeout(() => {
        title.textContent =
            "Alright, I'm going to ask you a serious question now";

        sequenceTimeout = setTimeout(question3, 5000);

    }, 3000);
}

// คำถามที่ 3
function question3() {
    clearTimers();

    title.textContent =
        "Will you be my special someone?";

    buttons.innerHTML = "";
    feedback.textContent = "";

    const yes = createButton("yesBtn", "YES", finalAnswer);
    const no = createButton("noBtn", "NO", null, true);

    buttons.appendChild(yes);
    buttons.appendChild(no);

    // เริ่มนับถอยหลัง 60 วินาที
    let seconds = 60;
    timer.textContent = "Time left: " + seconds + "s";

    countdown = setInterval(() => {
        seconds--;

        timer.textContent = "Time left: " + seconds + "s";

        if (seconds <= 0) {
            clearInterval(countdown);
            clearTimeout(sequenceTimeout);

            timeoutError();
        }
    }, 1000);
}

// เมื่อหมดเวลา
function timeoutError() {
    title.textContent = "ERROR PLEASE TRY AGAIN";

    buttons.innerHTML = "";
    timer.textContent = "";
    feedback.textContent = "";

    sequenceTimeout = setTimeout(() => {
        question3();
    }, 2000);
}

// คำตอบสุดท้าย
function finalAnswer() {
    clearTimers();

    title.textContent = "Thank you for choosing me! ❤️";

    buttons.innerHTML = "";
    timer.textContent = "";

    feedback.textContent = "You are my special someone. ❤️";
}

// เริ่มต้นเว็บไซต์
startPage();

// Floating heart animation
const heartContainer = document.getElementById("hearts");

function createFloatingHeart() {
    const heart = document.createElement("div");

    heart.className = "floating-heart";

    const heartSymbols = ["♥", "♡", "💕", "💗", "💖"];

    heart.textContent =
        heartSymbols[Math.floor(Math.random() * heartSymbols.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 25) + "px";

    const duration = 5 + Math.random() * 6;

    heart.style.animationDuration = duration + "s";

    heartContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, duration * 1000);
}

// Create hearts continuously
setInterval(createFloatingHeart, 500);
