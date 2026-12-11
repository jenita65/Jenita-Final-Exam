const title = document.getElementById("top");
const colors = ["#e45b5b", "#2196e8", "green", "orange", "purple"];
let idx = 0;

title.style.cursor = "pointer";
title.addEventListener("click", function () {
    idx = (idx + 1) % colors.length;
    title.style.textDecorationColor = colors[idx];
});

const topInputs = document.querySelectorAll(".top input");
const topBtn = document.querySelector(".top button");
let bonusUnlocked = false;

topBtn.addEventListener("click", function () {
    if (topInputs[0].value.trim() === "" || topInputs[1].value.trim() === "") {
        alert("Please enter both Name and Major first!");
        return;
    }
    bonusUnlocked = true;
    alert("Information submitted! Bonus unlocked.");
});

const detailsBox = document.querySelector(".details");
const gradeSelect = detailsBox.querySelector("select");
const gradeText = document.createElement("div");
gradeText.style.marginTop = "8px";
detailsBox.appendChild(gradeText);

gradeSelect.addEventListener("change", function () {
    gradeText.textContent = "Your current grade is: " + gradeSelect.value;
});

const questionsBox = document.querySelector(".questions");
const semesterSelect = questionsBox.querySelector("select");
const semesterNote = document.createElement("div");
semesterNote.style.fontSize = "7px";
semesterNote.style.marginBottom = "4px";
semesterSelect.parentElement.insertAdjacentElement("afterend", semesterNote);

semesterSelect.addEventListener("change", function () {
    semesterNote.textContent = "Semester status: " + semesterSelect.value;
});

const liveInfo = document.createElement("div");
liveInfo.style.marginTop = "8px";
liveInfo.style.lineHeight = "14px";

const charLine = document.createElement("div");
charLine.textContent = "Characters typed: 0";
const dayLine = document.createElement("div");
const subjectLine = document.createElement("div");

liveInfo.appendChild(charLine);
liveInfo.appendChild(dayLine);
liveInfo.appendChild(subjectLine);
questionsBox.appendChild(liveInfo);

const textarea = questionsBox.querySelector("textarea");
textarea.addEventListener("input", function () {
    charLine.textContent = "Characters typed: " + textarea.value.length;
});

const dayRadios = questionsBox.querySelectorAll('input[name="day"]');
dayRadios.forEach(function (radio) {
    radio.addEventListener("change", function () {
        let dayName = "";
        if (radio.nextElementSibling && radio.nextElementSibling.classList.contains("red-day")) {
            dayName = radio.nextElementSibling.textContent.trim();
        } else {
            dayName = radio.nextSibling.textContent.trim();
        }
        dayLine.textContent = "You selected " + dayName + "!";
    });
});

const checkboxes = questionsBox.querySelectorAll('input[type="checkbox"]');
checkboxes.forEach(function (cb) {
    cb.addEventListener("change", function () {
        let picked = [];
        checkboxes.forEach(function (item) {
            if (item.checked) {
                picked.push(item.nextSibling.textContent.trim());
            }
        });
        subjectLine.textContent = picked.length > 0 ? "You selected " + picked.join(", ") + " subject." : "";
    });
});

const submitBtn = document.querySelector(".submit");
submitBtn.addEventListener("mouseover", function () {
    submitBtn.style.backgroundColor = "#145214";
});
submitBtn.addEventListener("mouseout", function () {
    submitBtn.style.backgroundColor = "green";
});

const form = document.querySelector("form");
const container = document.querySelector(".container");
const summaryDiv = document.createElement("div");
container.appendChild(summaryDiv);

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nameVal = topInputs[0].value;
    const majorVal = topInputs[1].value;
    const emailVal = detailsBox.querySelector('input[type="email"]').value;

    const genderChecked = detailsBox.querySelector('input[name="gender"]:checked');
    const genderVal = genderChecked ? genderChecked.nextSibling.textContent.trim() : "";

    const gradeVal = gradeSelect.value;
    const semesterVal = semesterSelect.value;

    let subjectsArr = [];
    checkboxes.forEach(function (item) {
        if (item.checked) {
            subjectsArr.push(item.nextSibling.textContent.trim());
        }
    });

    const dayChecked = questionsBox.querySelector('input[name="day"]:checked');
    let dayVal = "";
    if (dayChecked) {
        if (dayChecked.nextElementSibling && dayChecked.nextElementSibling.classList.contains("red-day")) {
            dayVal = dayChecked.nextElementSibling.textContent.trim();
        } else {
            dayVal = dayChecked.nextSibling.textContent.trim();
        }
    }

    const commentVal = textarea.value;
    const bonusHtml = bonusUnlocked
        ? `<p style="font-weight:bold; font-size:9px; margin:6px 0;">Congratulation, you get the bonus!</p>`
        : "";

    summaryDiv.innerHTML = `
        <div style="margin-top:10px; border-top:1px solid #999; background-color:white; padding-bottom:6px;">
            <div style="background-color:#d8e6f8; text-align:center; padding:8px 0; margin-top:6px;">
                <span style="font-family:Georgia, serif; font-size:22px; font-weight:bold; color:#172b55;">
                    <span style="font-size:32px;">S</span>urvey Summary
                </span>
            </div>
            <div style="padding:4px 8px; font-size:8px; line-height:13px; color:#172b55;">
                ${bonusHtml}
                <div>Name: ${nameVal}</div>
                <div>Major: ${majorVal}</div>
                <div>Email: ${emailVal}</div>
                <div>Gender: ${genderVal}</div>
                <div>Grade: ${gradeVal}</div>
                <div>Semester: ${semesterVal}</div>
                <div>Subjects: ${subjectsArr.join(", ")}</div>
                <div>Favorite day: ${dayVal}</div>
                <div>Comments: ${commentVal}</div>
                <div style="margin-top:3px;">Survey submitted successfully!</div>
            </div>
        </div>
    `;
});