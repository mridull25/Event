
/************ AUTH ************/
function registerUser() {
    let users = load("users");

    let user = document.getElementById("regUser").value;
    let pass = document.getElementById("regPass").value;

    if (!user || !pass) {
        alert("Please fill all fields");
        return;
    }

    users.push({ user, pass });
    save("users", users);

    alert("User Registered!");
}

function login() {
    let users = load("users");

    let user = document.getElementById("loginUser").value;
    let pass = document.getElementById("loginPass").value;

    let found = users.find(u => u.user === user && u.pass === pass);

    if (found) {
        localStorage.setItem("loggedIn", user);
        window.location = "dashboard.html";
    } else {
        alert("Invalid login credentials");
    }
}

/************ EVENTS ************/
/************ EVENTS ************/
function saveEvent() {
    let id = document.getElementById("editEventId").value;
    let name = document.getElementById("eventName").value;
    let date = document.getElementById("eventDate").value;

    if (!name || !date) {
        alert("Please enter event name and date");
        return;
    }

    let events = load("events");
    if (!Array.isArray(events)) events = [];

    if (id) {
        // Update existing event
        let index = events.findIndex(e => e.id == id);
        if (index !== -1) {
            events[index].name = name;
            events[index].date = date;
            alert("Event Updated!");
        }
    } else {
        // Create new event
        events.push({
            id: Date.now(),
            name,
            date,
            attendees: []
        });
        alert("Event Created!");
    }

    save("events", events);
    cancelEdit(); // Reset form
    loadEvents();
}

function deleteEvent(id) {
    if (!confirm("Are you sure you want to delete this event?")) return;

    let events = load("events");
    if (!Array.isArray(events)) events = [];

    events = events.filter(e => e.id != id);
    save("events", events);
    loadEvents();
}

function editEvent(id) {
    let events = load("events");
    let event = events.find(e => e.id == id);

    if (event) {
        document.getElementById("editEventId").value = event.id;
        document.getElementById("eventName").value = event.name;
        document.getElementById("eventDate").value = event.date;

        document.getElementById("saveEventBtn").innerText = "Update Event";
        document.getElementById("cancelEditBtn").style.display = "inline-block";
    }
}

function cancelEdit() {
    document.getElementById("editEventId").value = "";
    document.getElementById("eventName").value = "";
    document.getElementById("eventDate").value = "";
    document.getElementById("saveEventBtn").innerText = "Create Event";
    document.getElementById("cancelEditBtn").style.display = "none";
}

function searchEvents() {
    let query = document.getElementById("searchEvent").value.toLowerCase();
    loadEvents(query);
}

function loadEvents(filter = "") {
    let events = load("events");
    if (!Array.isArray(events)) events = [];

    let list = document.getElementById("eventList");
    if (!list) return;

    list.innerHTML = "";

    let filteredEvents = events.filter(e => e.name.toLowerCase().includes(filter));

    if (filteredEvents.length === 0) {
        list.innerHTML = "<p>No events found.</p>";
        return;
    }

    filteredEvents.forEach(event => {
        let div = document.createElement("div");
        div.className = "event-item";

        div.innerHTML = `
            <h3>${event.name}</h3>
            <p>${event.date}</p>
            <div class="actions">
                <button onclick="openEvent(${event.id})">Open</button>
                <button onclick="editEvent(${event.id})" style="background-color: #ffc107; color: black;">Edit</button>
                <button onclick="deleteEvent(${event.id})" style="background-color: #dc3545;">Delete</button>
            </div>
        `;

        list.appendChild(div);
    });
}

function openEvent(id) {
    localStorage.setItem("currentEvent", id);
    window.location = "event.html";
}

/************ ATTENDEES ************/
function registerAttendee() {
    let events = load("events");
    let id = localStorage.getItem("currentEvent");
    let event = events.find(e => e.id == id);

    let name = document.getElementById("attendeeName").value;

    if (!name) {
        alert("Enter attendee name");
        return;
    }

    event.attendees.push(name);
    save("events", events);

    document.getElementById("attendeeName").value = "";
    loadAttendees();
}

function loadAttendees() {
    let events = load("events");
    let id = localStorage.getItem("currentEvent");
    let event = events.find(e => e.id == id);

    if (!event) return;

    let titleEl = document.getElementById("eventTitle");
    let dateEl = document.getElementById("eventDate");
    let list = document.getElementById("attendeeList");

    if (titleEl) titleEl.innerText = event.name;
    if (dateEl) dateEl.innerText = "Date: " + event.date;

    if (!list) return;

    list.innerHTML = "";

    event.attendees.forEach(a => {
        let div = document.createElement("div");
        div.className = "attendee-item";
        div.innerText = a;
        list.appendChild(div);
    });
}

/************ AUTO LOAD ************/
document.addEventListener("DOMContentLoaded", function () {
    loadEvents();
    loadAttendees();
});
