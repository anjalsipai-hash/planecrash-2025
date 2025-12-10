// Casualty data
const casualties = [
    { name: "Passenger 1", status: "Deceased" },
    { name: "Passenger 2", status: "Deceased" },
    { name: "Passenger 3", status: "Deceased" },
    { name: "Ground Casualty 1", status: "Deceased" },
    { name: "Survivor", status: "Survived" }
];

// Timeline data
const timeline = [
    "10:00 AM - Flight takes off from Ahmedabad.",
    "10:01 AM - Engine fuel switches moved to CUTOFF.",
    "10:02 AM - Aircraft loses thrust.",
    "10:03 AM - Plane crashes near B.J. Medical College.",
    "10:15 AM - Emergency services arrive on site."
];

// Display casualties if on casualties.html
const casualtyList = document.getElementById("casualtyList");
if(casualtyList) {
    casualties.forEach(person => {
        const li = document.createElement("li");
        li.textContent = `${person.name} - ${person.status}`;
        casualtyList.appendChild(li);
    });
}

// Display timeline if on timeline.html
const showTimelineBtn = document.getElementById("showTimelineBtn");
const timelineList = document.getElementById("timelineList");
if(showTimelineBtn) {
    showTimelineBtn.addEventListener("click", () => {
        timelineList.innerHTML = "";
        timeline.forEach(event => {
            const li = document.createElement("li");
            li.textContent = event;
            timelineList.appendChild(li);
        });
    });
}
