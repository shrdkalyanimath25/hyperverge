Bus Seat Booking (Node 16 / Express / SQLite)
A bus seat booking system built with Node.js, Express, and SQLite. Users can book seats online, and admins can manage bookings. The project demonstrates a simple yet functional web application with real-time seat availability, booking history, and administrative controls.
________________________________________
Features
User Features
•	View total, booked, and available seats in real time.
•	Book a seat by providing name, phone number, and optional details (age, gender, email).
•	See personal booking history by entering a phone number.
•	Cancel any of your own booked seats.
Admin Features
•	Login required to access the admin panel.
•	View all bookings and booking history.
•	Cancel any booked seat.
•	Reset all seats to unbooked and clear the booking history.
•	Admin actions are logged with timestamps for tracking.
Database
•	Uses SQLite (or JSON file in this version) to store seats and bookings.
•	Database is auto-created when the server runs for the first time.
________________________________________
Installation & Setup
1.	Clone the repository to your local machine.
2.	Install Node.js dependencies with npm install.
3.	Start the server using npm start.
4.	Open your browser and navigate to http://localhost:3000 to access the booking page.
________________________________________
Admin Access
•	Username: admin
•	Password: 1234
Admin can view the full booking history, cancel any seat, and reset all seats.
________________________________________
How to Use
For Users
1.	Open the app in a browser.
2.	View the available seats in the grid.
3.	Click on an available seat to book it.
4.	Fill in your details and confirm the booking.
5.	Enter your phone number in the "My Bookings" section to see all your bookings.
6.	Cancel any of your bookings directly from the "My Bookings" section.
For Admin
1.	Login using admin credentials.
2.	View seat statistics and full booking history.
3.	Cancel any seat as needed.
4.	Reset all seats to clear bookings and history.
________________________________________
Project Structure
•	server.js: Main backend server using Express.
•	public/: Frontend files including HTML, CSS, and JavaScript.
•	data.json or bus.db: Database for storing seat and booking information.
•	package.json: Project metadata and dependencies.
________________________________________
Technology Stack
•	Node.js 16+
•	Express.js
•	SQLite / JSON-based storage
•	Bootstrap 5 for frontend UI
________________________________________
Benefits & Use Cases
•	Real-time bus seat management system.
•	User-friendly interface for booking and viewing personal history.
•	Admin panel for complete control over bookings.
•	Can be extended for multi-bus or multi-route management.
________________________________________
License
This project is open-source and free to use for personal, educational, or learning purposes.

