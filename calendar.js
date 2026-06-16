// =========================
// ELEMENTS
// =========================
const monthYear = document.getElementById("monthYear");
const calendarDays = document.getElementById("calendarDays");

const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");

const selectedDateText = document.getElementById("selectedDate");

const noteText = document.getElementById("noteText");
const saveNoteBtn = document.getElementById("saveNoteBtn");

let notes = JSON.parse(localStorage.getItem("calendarNotes")) || {};

// =========================
// DATE VARIABLES
// =========================
let currentDate = new Date();

let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();

let selectedDate = null;

// =========================
// RENDER CALENDAR
// =========================
function renderCalendar() {

    calendarDays.innerHTML = "";

    const months = [
        "January", "February", "March",
        "April", "May", "June",
        "July", "August", "September",
        "October", "November", "December"
    ];

    monthYear.textContent =
        `${months[currentMonth]} ${currentYear}`;

    // First day of month
    const firstDay =
        new Date(currentYear, currentMonth, 1).getDay();

    // Total days in month
    const totalDays =
        new Date(currentYear, currentMonth + 1, 0).getDate();

    // Empty boxes before first day
    for (let i = 0; i < firstDay; i++) {

        const emptyDiv = document.createElement("div");

        emptyDiv.className =
            "calendar-day empty";

        calendarDays.appendChild(emptyDiv);
    }

    // Create Days
    for (let day = 1; day <= totalDays; day++) {

        const dayDiv = document.createElement("div");

        dayDiv.className = "calendar-day";

        dayDiv.textContent = day;

        // Today's date highlight
        if (
            day === currentDate.getDate() &&
            currentMonth === currentDate.getMonth() &&
            currentYear === currentDate.getFullYear()
        ) {
            dayDiv.classList.add("today");
        }

        // Date Click
        dayDiv.addEventListener("click", function () {

    document
        .querySelectorAll(".calendar-day")
        .forEach(dayBox => {

            dayBox.classList.remove("selected");
        });

    dayDiv.classList.add("selected");

    selectedDate =
        `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;

    selectedDateText.textContent =
        selectedDate;

    // Load saved note
    noteText.value = notes[selectedDate] || "";
});
        
            // append the day to calendar
            calendarDays.appendChild(dayDiv);
        }

    }

// =========================
// PREVIOUS MONTH
// =========================
prevMonthBtn.addEventListener("click", function () {

    currentMonth--;

    if (currentMonth < 0) {

        currentMonth = 11;
        currentYear--;
    }

    renderCalendar();
});

// =========================
// NEXT MONTH
// =========================
nextMonthBtn.addEventListener("click", function () {

    currentMonth++;

    if (currentMonth > 11) {

        currentMonth = 0;
        currentYear++;
    }

    renderCalendar();
});

// =========================
// INITIAL LOAD
// =========================

saveNoteBtn.addEventListener("click", function () {

    if (!selectedDate) {

        alert("Please select a date first.");
        return;
    }

    notes[selectedDate] = noteText.value;

    localStorage.setItem(
        "calendarNotes",
        JSON.stringify(notes)
    );

    alert("✅ Note saved successfully!");

    renderCalendar();
});

renderCalendar();

