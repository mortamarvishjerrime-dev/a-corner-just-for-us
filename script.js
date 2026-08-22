/* =====================================================
   FIREBASE IMPORTS
===================================================== */

import {
    initializeApp
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-app.js";

import {
    getAuth,
    signInWithEmailAndPassword,
    onAuthStateChanged
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-auth.js";

import {
    getFirestore,
    doc,
    getDoc,
    setDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";


/* =====================================================
   FIREBASE CONFIG
===================================================== */

const firebaseConfig = {
    apiKey: "AIzaSyBTXpw7uqAqYEUZ6pn1FvATXaLDEnMl2Jc",
    authDomain: "a-corner-just-for-us.firebaseapp.com",
    projectId: "a-corner-just-for-us",
    storageBucket: "a-corner-just-for-us.firebasestorage.app",
    messagingSenderId: "1054059308325",
    appId: "1:1054059308325:web:15e9db3d5292acdd97e6cc",
    measurementId: "G-D0YW6V1355"
};


/* =====================================================
   INITIALIZE FIREBASE
===================================================== */

const firebaseApp =
    initializeApp(firebaseConfig);

const auth =
    getAuth(firebaseApp);

const db =
    getFirestore(firebaseApp);


/* =====================================================
   WEBSITE SETTINGS
===================================================== */


/*
    MAIN WEBSITE PASSWORD

    Change this.
*/

const WEBSITE_PASSWORD = "OURS";


/*
    BIRTHDAY

    Example:
    June 15

    Change this to the actual birthday.
*/

const BIRTHDAY_MONTH = 6;

const BIRTHDAY_DAY = 15;


/*
    SECRET CODES

    Change these.
*/

const GRADUATION_CODE =
    "TASSEL2027";

const BOARD_EXAM_CODE =
    "LICENSED";


/*
    FUTURE LETTER DATE

    Format:

    YYYY-MM-DD
*/

const FUTURE_LETTER_DATE =
    "2027-06-15";


/*
    FUTURE LETTER CONTENT
*/

const FUTURE_LETTER = `
Dear future us,

If you're reading this, then the day
we chose finally arrived.

I wonder where we are now.

I wonder what changed.

I hope we're still looking back at
the little things and realizing that
those were the moments that mattered.

I hope we're still choosing each other
in all the ordinary days.

And if life took us somewhere unexpected,
I hope we remember this version of us —
the one that wanted to leave a little
piece of the present for the future.

With love,

us.
`;


/* =====================================================
   12 MONTHS DATA
===================================================== */

const months = [

    {
        name: "January",

        image: "images/january.jpg",

        caption:
            "the beginning of another chapter."
    },

    {
        name: "February",

        image: "images/february.jpg",

        caption:
            "a little moment worth keeping."
    },

    {
        name: "March",

        image: "images/march.jpg",

        caption:
            "another page in our story."
    },

    {
        name: "April",

        image: "images/april.jpg",

        caption:
            "some memories stay quietly."
    },

    {
        name: "May",

        image: "images/may.jpg",

        caption:
            "one more month of us."
    },

    {
        name: "June",

        image: "images/june.jpg",

        caption:
            "the kind of month worth remembering."
    },

    {
        name: "July",

        image: "images/july.jpg",

        caption:
            "another little piece of our story."
    },

    {
        name: "August",

        image: "images/august.jpg",

        caption:
            "ordinary days, special memories."
    },

    {
        name: "September",

        image: "images/september.jpg",

        caption:
            "still collecting moments."
    },

    {
        name: "October",

        image: "images/october.jpg",

        caption:
            "a chapter only we understand."
    },

    {
        name: "November",

        image: "images/november.jpg",

        caption:
            "another memory to keep."
    },

    {
        name: "December",

        image: "images/december.jpg",

        caption:
            "and another year becomes a memory."
    }

];


/* =====================================================
   DOM ELEMENTS
===================================================== */

const passwordScreen =
    document.getElementById(
        "passwordScreen"
    );

const passwordInput =
    document.getElementById(
        "passwordInput"
    );

const openButton =
    document.getElementById(
        "openButton"
    );

const togglePassword =
    document.getElementById(
        "togglePassword"
    );

const passwordError =
    document.getElementById(
        "passwordError"
    );

const mainPage =
    document.getElementById(
        "mainPage"
    );


/* =====================================================
   PASSWORD SCREEN
===================================================== */

function openWebsite() {

    const enteredPassword =
        passwordInput.value.trim();

    if (
        enteredPassword ===
        WEBSITE_PASSWORD
    ) {

        passwordScreen.classList.add(
            "hidden"
        );

        mainPage.classList.remove(
            "hidden"
        );

        sessionStorage.setItem(
            "cornerUnlocked",
            "true"
        );

        window.scrollTo({
            top: 0,
            behavior: "instant"
        });

    } else {

        passwordError.textContent =
            "That isn't the one. Try again.";

        passwordInput.value = "";

        passwordInput.focus();

    }

}


/* CLICK */

openButton.addEventListener(
    "click",
    openWebsite
);


/* ENTER KEY */

passwordInput.addEventListener(
    "keydown",
    function (event) {

        if (
            event.key === "Enter"
        ) {

            openWebsite();

        }

    }
);


/* SHOW / HIDE PASSWORD */

togglePassword.addEventListener(
    "click",
    function () {

        if (
            passwordInput.type ===
            "password"
        ) {

            passwordInput.type =
                "text";

            togglePassword.textContent =
                "HIDE";

        } else {

            passwordInput.type =
                "password";

            togglePassword.textContent =
                "SHOW";

        }

    }
);


/* =====================================================
   RESTORE WEBSITE SESSION
===================================================== */

if (
    sessionStorage.getItem(
        "cornerUnlocked"
    ) === "true"
) {

    passwordScreen.classList.add(
        "hidden"
    );

    mainPage.classList.remove(
        "hidden"
    );

}


/* =====================================================
   12 MONTHS + LIGHTBOX MODAL WITH NAVIGATION
===================================================== */

const monthsGrid = document.getElementById("monthsGrid");

// Modal DOM Elements
const photoModal = document.getElementById("photoModal");
const closeModal = document.getElementById("closeModal");
const modalPhoto = document.getElementById("modalPhoto");
const modalTitle = document.getElementById("modalTitle");
const modalCaption = document.getElementById("modalCaption");

const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

let currentMonthIndex = 0;

function renderMonths() {
    monthsGrid.innerHTML = "";

    months.forEach(function (month, index) {
        const card = document.createElement("article");
        card.className = "month-card";

        card.innerHTML = `
            <div
                class="month-photo"
                style="background-image: url('${month.image}');"
                aria-label="${month.name}"
            ></div>
            <div class="month-info">
                <h3>${month.name}</h3>
                <p>${month.caption}</p>
            </div>
        `;

        card.addEventListener("click", function () {
            openLightbox(index);
        });

        monthsGrid.appendChild(card);
    });
}

function updateModalContent(index) {
    const month = months[index];
    modalPhoto.style.backgroundImage = `url('${month.image}')`;
    modalTitle.textContent = month.name;
    modalCaption.textContent = month.caption;
}

function openLightbox(index) {
    currentMonthIndex = index;
    updateModalContent(currentMonthIndex);

    photoModal.classList.remove("hidden");
    photoModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
}

function closeLightbox() {
    photoModal.classList.add("hidden");
    photoModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
}

function showPrevMonth() {
    currentMonthIndex = (currentMonthIndex - 1 + months.length) % months.length;
    updateModalContent(currentMonthIndex);
}

function showNextMonth() {
    currentMonthIndex = (currentMonthIndex + 1) % months.length;
    updateModalContent(currentMonthIndex);
}

// Navigation button events
prevMonthBtn.addEventListener("click", showPrevMonth);
nextMonthBtn.addEventListener("click", showNextMonth);

// Close events
closeModal.addEventListener("click", closeLightbox);

photoModal.addEventListener("click", function (event) {
    if (event.target === photoModal) {
        closeLightbox();
    }
});

// Keyboard navigation (Esc, Left Arrow, Right Arrow)
document.addEventListener("keydown", function (event) {
    if (!photoModal.classList.contains("hidden")) {
        if (event.key === "Escape") {
            closeLightbox();
        } else if (event.key === "ArrowLeft") {
            showPrevMonth();
        } else if (event.key === "ArrowRight") {
            showNextMonth();
        }
    }
});

renderMonths();


/* =====================================================
   BIRTHDAY AUTOMATIC UNLOCK
===================================================== */

function checkBirthday() {

    const birthdayStatus =
        document.getElementById(
            "birthdayStatus"
        );

    const birthdayMessage =
        document.getElementById(
            "birthdayMessage"
        );

    const today =
        new Date();

    const currentMonth =
        today.getMonth() + 1;

    const currentDay =
        today.getDate();


    if (
        currentMonth ===
            BIRTHDAY_MONTH
        &&
        currentDay ===
            BIRTHDAY_DAY
    ) {

        birthdayStatus.textContent =
            "unlocked today.";

        birthdayStatus.style.display =
            "none";

        birthdayMessage.classList.remove(
            "hidden"
        );

    } else {

        birthdayStatus.textContent =
            "opens on your birthday.";

        birthdayMessage.classList.add(
            "hidden"
        );

    }

}


checkBirthday();


/* =====================================================
   GRADUATION CODE
===================================================== */

const graduationInput =
    document.getElementById(
        "graduationCode"
    );

const graduationButton =
    document.getElementById(
        "graduationButton"
    );

const graduationStatus =
    document.getElementById(
        "graduationStatus"
    );

const graduationMessage =
    document.getElementById(
        "graduationMessage"
    );


graduationButton.addEventListener(
    "click",
    function () {

        const code =
            graduationInput.value
                .trim()
                .toUpperCase();

        if (
            code ===
            GRADUATION_CODE
                .toUpperCase()
        ) {

            graduationMessage.classList.remove(
                "hidden"
            );

            graduationStatus.textContent =
                "unlocked.";

            graduationStatus.style.color =
                "var(--teal)";

            graduationInput.value = "";

        } else {

            graduationStatus.textContent =
                "incorrect code.";

            graduationStatus.style.color =
                "var(--danger)";

        }

    }
);


/* =====================================================
   BOARD EXAM CODE
===================================================== */

const boardExamInput =
    document.getElementById(
        "boardExamCode"
    );

const boardExamButton =
    document.getElementById(
        "boardExamButton"
    );

const boardExamStatus =
    document.getElementById(
        "boardExamStatus"
    );

const boardExamMessage =
    document.getElementById(
        "boardExamMessage"
    );


boardExamButton.addEventListener(
    "click",
    function () {

        const code =
            boardExamInput.value
                .trim()
                .toUpperCase();

        if (
            code ===
            BOARD_EXAM_CODE
                .toUpperCase()
        ) {

            boardExamMessage.classList.remove(
                "hidden"
            );

            boardExamStatus.textContent =
                "unlocked.";

            boardExamStatus.style.color =
                "var(--teal)";

            boardExamInput.value = "";

        } else {

            boardExamStatus.textContent =
                "incorrect code.";

        }

    }
);


/* =====================================================
   FIREBASE LOGIN UI
===================================================== */

const firebaseLogin =
    document.getElementById(
        "firebaseLogin"
    );

const cloudButton =
    document.getElementById(
        "cloudButton"
    );

const closeLogin =
    document.getElementById(
        "closeLogin"
    );

const firebaseLoginButton =
    document.getElementById(
        "firebaseLoginButton"
    );

const emailInput =
    document.getElementById(
        "emailInput"
    );

const firebasePasswordInput =
    document.getElementById(
        "firebasePasswordInput"
    );

const firebaseLoginStatus =
    document.getElementById(
        "firebaseLoginStatus"
    );


/* OPEN LOGIN */

cloudButton.addEventListener(
    "click",
    function () {

        firebaseLogin.classList.remove(
            "hidden"
        );

    }
);


/* CLOSE LOGIN */

closeLogin.addEventListener(
    "click",
    function () {

        firebaseLogin.classList.add(
            "hidden"
        );

    }
);


/* =====================================================
   FIREBASE AUTH STATE
===================================================== */

let currentUser = null;


onAuthStateChanged(
    auth,
    function (user) {

        currentUser = user;

        if (user) {

            cloudButton.textContent =
                "CLOUD ✓";

            loadCloudData();

        } else {

            cloudButton.textContent =
                "CLOUD";

        }

    }
);


/* =====================================================
   FIREBASE LOGIN
===================================================== */

firebaseLoginButton.addEventListener(
    "click",
    async function () {

        const email =
            emailInput.value.trim();

        const password =
            firebasePasswordInput.value;

        if (!email || !password) {

            firebaseLoginStatus.textContent =
                "Enter your email and password.";

            return;

        }

        firebaseLoginButton.disabled =
            true;

        firebaseLoginStatus.textContent =
            "connecting...";

        try {

            await signInWithEmailAndPassword(
                auth,
                email,
                password
            );

            firebaseLoginStatus.textContent =
                "connected.";

            setTimeout(
                function () {

                    firebaseLogin.classList.add(
                        "hidden"
                    );

                },
                700
            );

        } catch (error) {

            console.error(error);

            firebaseLoginStatus.textContent =
                firebaseErrorMessage(
                    error.code
                );

        } finally {

            firebaseLoginButton.disabled =
                false;

        }

    }
);


/* =====================================================
   FIREBASE ERROR MESSAGES
===================================================== */

function firebaseErrorMessage(
    errorCode
) {

    switch (errorCode) {

        case
        "auth/invalid-credential":

            return "Email or password is incorrect.";

        case
        "auth/user-not-found":

            return "Account not found.";

        case
        "auth/wrong-password":

            return "Incorrect password.";

        case
        "auth/invalid-email":

            return "Please enter a valid email.";

        case
        "auth/too-many-requests":

            return "Too many attempts. Try again later.";

        default:

            return "Could not connect to the cloud.";

    }

}


/* =====================================================
   HER LETTER
===================================================== */

const herLetter =
    document.getElementById(
        "herLetter"
    );

const saveHerLetter =
    document.getElementById(
        "saveHerLetter"
    );

const letterSaveStatus =
    document.getElementById(
        "letterSaveStatus"
    );


/* SAVE */

saveHerLetter.addEventListener(
    "click",
    async function () {

        if (!currentUser) {

            firebaseLogin.classList.remove(
                "hidden"
            );

            firebaseLoginStatus.textContent =
                "Connect to the cloud first.";

            return;

        }

        const letter =
            herLetter.value.trim();

        if (!letter) {

            letterSaveStatus.textContent =
                "Write something first.";

            return;

        }

        saveHerLetter.disabled =
            true;

        letterSaveStatus.textContent =
            "saving...";

        try {

            await setDoc(
                doc(
                    db,
                    "corner",
                    "private"
                ),
                {
                    herLetter:
                        letter,

                    herLetterUpdated:
                        new Date()
                },
                {
                    merge: true
                }
            );

            letterSaveStatus.textContent =
                "saved to our little corner.";

        } catch (error) {

            console.error(error);

            letterSaveStatus.textContent =
                "couldn't save the letter.";

        } finally {

            saveHerLetter.disabled =
                false;

        }

    }
);


/* =====================================================
   LOAD CLOUD DATA
===================================================== */

async function loadCloudData() {

    if (!currentUser) {
        return;
    }

    try {

        const privateDoc =
            await getDoc(
                doc(
                    db,
                    "corner",
                    "private"
                )
            );

        if (
            privateDoc.exists()
        ) {

            const data =
                privateDoc.data();


            /* HER LETTER */

            if (
                data.herLetter
            ) {

                herLetter.value =
                    data.herLetter;

            }

        }

    } catch (error) {

        console.error(
            "Cloud loading error:",
            error
        );

    }

}


/* =====================================================
   FUTURE LETTER & COUNTDOWN TIMER
===================================================== */

const futureStatus = document.getElementById("futureStatus");
const futureLetterContent = document.getElementById("futureLetterContent");
const countdownTimer = document.getElementById("countdownTimer");

const daysEl = document.getElementById("countdownDays");
const hoursEl = document.getElementById("countdownHours");
const minutesEl = document.getElementById("countdownMinutes");
const secondsEl = document.getElementById("countdownSeconds");

let countdownInterval = null;

function checkFutureLetter() {
    const parts = FUTURE_LETTER_DATE.split("-");
    const year = Number(parts[0]);
    const month = Number(parts[1]);
    const day = Number(parts[2]);

    const unlockDate = new Date(year, month - 1, day, 0, 0, 0);
    const now = new Date();
    const timeRemaining = unlockDate - now;

    if (timeRemaining <= 0) {
        // UNLOCKED
        if (countdownInterval) clearInterval(countdownInterval);

        futureStatus.textContent = "the time has finally come.";
        countdownTimer.classList.add("hidden");

        futureLetterContent.textContent = FUTURE_LETTER.trim();
        futureLetterContent.classList.remove("hidden");
    } else {
        // LOCKED - UPDATE TIMER
        futureStatus.textContent = "locked — opening in:";
        futureLetterContent.classList.add("hidden");
        countdownTimer.classList.remove("hidden");

        const days = Math.floor(timeRemaining / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeRemaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeRemaining % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeRemaining % (1000 * 60)) / 1000);

        daysEl.textContent = String(days).padStart(2, "0");
        hoursEl.textContent = String(hours).padStart(2, "0");
        minutesEl.textContent = String(minutes).padStart(2, "0");
        secondsEl.textContent = String(seconds).padStart(2, "0");
    }
}

// Initial check & continuous 1-second interval update
checkFutureLetter();
countdownInterval = setInterval(checkFutureLetter, 1000);


/* =====================================================
   MIDNIGHT DATE CHECK
===================================================== */

setInterval(
    function () {

        checkBirthday();

        checkFutureLetter();

    },
    60 * 1000
);