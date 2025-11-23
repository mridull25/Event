# Smart Event Registration System

A modern, web-based application for managing events, registrations, and attendees. This system is built using pure HTML, CSS, and JavaScript, utilizing the browser's LocalStorage for data persistence.

## 🚀 Features

- **User Authentication**: Users can register and log in to access the dashboard.
- **Event Management**: Create new events with names and dates.
- **Event Listing**: View all created events in a clean list format.
- **Attendee Registration**: Open specific events and register attendees.
- **Data Persistence**: All data (users, events, attendees) is saved locally in your browser, so it remains available even after refreshing the page.

## 🛠️ Technologies Used

- **HTML5**: For the structure of the web pages.
- **CSS3**: For styling and layout.
- **JavaScript (ES6)**: For application logic and DOM manipulation.
- **LocalStorage**: For simulating a database to store user and event data.

## 📂 Project Structure

- `index.html`: The landing page of the application.
- `login.html`: User login and registration page.
- `dashboard.html`: Main dashboard for creating and viewing events.
- `event.html`: Details page for a specific event to manage attendees.
- `style.css`: Contains all the styling for the application.
- `script.js`: Main application logic (event handling, DOM updates).
- `data.js`: Helper functions for reading/writing to LocalStorage.

## 📖 How to Run

Since this is a **static web application** (client-side only), you do **not** need to run a backend server like Node.js.

### Option 1: Open Directly
1. Navigate to the project folder on your computer.
2. Double-click on `index.html`.
3. The application will open in your default web browser.

### Option 2: Use a Local Server (Recommended)
For the best experience, you can use a simple local server.

**Using Python:**
If you have Python installed, run this command in the project folder:
```bash
python -m http.server
```
Then open `http://localhost:8000` in your browser.

**Using VS Code Live Server:**
If you use Visual Studio Code, install the "Live Server" extension, right-click `index.html`, and select "Open with Live Server".

> **Note:** You previously tried running `node server.js`. This command failed because this project does not have (or need) a backend server file named `server.js`. Everything runs directly in your browser!
