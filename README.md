# RestorApp - Restaurant Order Management System

## Description
RestorApp is a comprehensive web-based solution designed to streamline the communication between customers and restaurant staff. The system manages the complete lifecycle of a food order, from initial menu browsing to final delivery. This project demonstrates advanced JavaScript techniques including asynchronous data handling, state management, and role-based access control (RBAC).

## How to Run the Project
1. Clone the repository to your local machine or download the source files.
2. Ensure you have the following files in the same directory:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `data.json`
3. Open `index.html` using a modern web browser. 
4. For the best experience, it is recommended to use an extension like "Live Server" in VS Code to maintain proper file execution.
5. Use the following test credentials to explore different roles:
   - Customer: `user@restorapp.com`
   - Administrator: `admin@restorapp.com`

## System Roles
### Customer (User)
- View the digital menu with real-time pricing and categories.
- Add multiple items to a shopping cart.
- Confirm and submit orders to the restaurant.
- Access a personal profile to track order history and total spending.

### Administrator (Admin)
- Access a global dashboard containing every order submitted to the system.
- Filter orders based on their current status (Pending, Preparing, Ready, Delivered).
- Manually update and confirm order status changes to manage restaurant workflow.

## Operational Workflow
1. **Authentication**: Users log in via the main form. The system validates the email against the local database and determines the appropriate view based on the assigned role.
2. **Order Creation**: Customers browse the menu and populate their cart. Upon confirmation, a new order object is created with a unique ID, timestamp, and a "Pending" status.
3. **Data Persistence**: All information regarding users, products, and orders is synchronized with the browser's LocalStorage to ensure data is not lost after a page refresh.
4. **Order Management**: The Administrator monitors the incoming orders. Once a selection is made via the status dropdown and confirmed with the update button, the global state is updated and reflected across all relevant views.
5. **Monitoring**: Customers can view their personal dashboard to check if their orders have been updated to "Ready" or "Delivered" by the administration.