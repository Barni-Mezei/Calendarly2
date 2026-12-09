let currentDate = new Date().toString().split(" ").slice(1, 5).join(" ");
document.getElementById("date").innerHTML = currentDate;

const calendar = document.getElementById("calendar");
const today = new Date();
const year = today.getFullYear();
const monthIndex = today.getMonth();
const firstOfMonth = new Date(year, monthIndex, 1);
const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

document.getElementById("currentMonth").textContent =
    firstOfMonth.toLocaleString("default", { month: "long" }).charAt(0).toUpperCase() + firstOfMonth.toLocaleString("default", { month: "long" }).slice(1);

calendar.querySelectorAll(".date").forEach(day => day.remove());

const blanksBeforeFirst = (firstOfMonth.getDay() + 6) % 7;
for (let i = 0; i < blanksBeforeFirst; i++) {
    const blank = document.createElement("div");
    blank.className = "date empty";
    blank.setAttribute("aria-hidden", "true");
    calendar.appendChild(blank);
}

for (let dayNumber = 1; dayNumber <= daysInMonth; dayNumber++) {
    const day = document.createElement("div");
    day.className = "date";
    day.textContent = dayNumber;
    calendar.appendChild(day);
}

window.addEventListener("resize", () => {
    const calendar = document.getElementById("calendar")
    if (window.innerWidth < 500) {
        const dateElements = calendar.querySelectorAll(".day");
        console.log(dateElements)
        for (const dateElement of dateElements) {
            console.log(dateElement)
            dateElement.innerText = dateElement.innerText.slice(0, 3);
        }
    }

})