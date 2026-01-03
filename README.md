# ROJR Portfolio

## Project Overview
The ROJR Portfolio is a web application designed to showcase projects and provide information about the developer. It utilizes Node.js and Express for the backend, with EJS as the templating engine for rendering dynamic HTML pages.

## Features
- User authentication (login and registration)
- Dynamic portfolio display
- Contact form for inquiries
- Admin panel for managing content

## Technologies Used
- Node.js
- Express.js
- EJS (Embedded JavaScript)
- PostgreSQL (for database)
- CSS for styling
- JavaScript for client-side functionality

## Project Structure
```
rojr-portfolio
├── src
│   ├── server.js          # Main entry point of the application
│   ├── app.js             # Express application configuration
│   ├── routes             # Route definitions
│   │   ├── index.js       # Main application routes
│   │   ├── auth.js        # Authentication routes
│   │   └── users.js       # User-related routes
│   ├── controllers        # Business logic for handling requests
│   │   ├── indexController.js  # Controller for home and portfolio pages
│   │   ├── authController.js   # Controller for authentication
│   │   └── userController.js    # Controller for user operations
│   ├── models             # Database models
│   │   └── user.model.js  # User model
│   ├── views              # EJS templates
│   │   ├── partials       # Reusable partials (header, footer)
│   │   ├── pages          # Main pages (home, portfolio, contact, admin)
│   │   └── error.ejs      # Error page template
│   ├── public             # Static files (CSS, JS, uploads)
│   │   ├── css            # Stylesheets
│   │   ├── js             # Client-side JavaScript
│   │   └── uploads        # Directory for uploaded files
│   ├── config             # Configuration files
│   │   └── db.js          # Database connection logic
│   └── middleware         # Middleware functions
│       └── auth.js        # Authentication middleware
├── package.json           # NPM configuration file
├── Procfile               # Render.com process file
├── .env.example           # Example environment variables
└── README.md              # Project documentation
```

## Setup Instructions
1. Clone the repository:
   ```
   git clone <repository-url>
   cd rojr-portfolio
   ```
## postgreSql
   you will find the db root download and save in line structure in the project 


2. Install dependencies:
   ```
   npm install
   ```

3. Create a `.env` file based on the `.env.example` file and fill in the required environment variables.

4. Start the application:
   ```
   npm start
   ```

5. Access the application at `http://localhost:5000`.

## Usage
- Navigate to the home page to view the portfolio.
- Use the contact form to send inquiries.
- Admin panel is available for managing content (login required).

## Contributing
Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License
This project is licensed under the MIT License.