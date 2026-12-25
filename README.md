# Zerodha Clone – Full Stack Stock Trading Platform

A full-stack stock trading web application inspired by Zerodha, built using **React.js, Node.js, Express.js, and MongoDB**. The platform provides an interactive trading dashboard to manage watchlists, holdings, positions, orders, and funds through a modern web interface.

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" />
  <img src="https://img.shields.io/badge/Bootstrap-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white" />
</p>

---

## 🌐 Live Demo

Explore the deployed application:

| Component | Live Link |
|---|---|
| Landing Page | [Visit Website](https://zerodha-clone-ten-rosy.vercel.app/) |
| Trading Dashboard | [Open Dashboard](https://zerodha-clone-nzwp.vercel.app/) |
| Backend API | [Backend Server](https://zerodha-clone-backend-p54p.onrender.com/) |
| GitHub Repository | [View Source Code](https://github.com/Krushna2656/Zerodha-Clone) |

---

## 📸 Application Preview

### 1. Landing Page

<p align="center">
  <img
    src="https://github.com/user-attachments/assets/4471bad7-2c15-4406-a963-ed3f2bdd3c47"
    width="100%"
    alt="Zerodha Clone Screenshot"
  />
</p>


### 2. Trading Dashboard

<!-- SPACE FOR IMAGE: Add screenshots/trading-dashboard.png -->

### 3. Watchlist & Market Overview

<!-- SPACE FOR IMAGE: Add screenshots/watchlist.png -->

### 4. Holdings & Portfolio

<!-- SPACE FOR IMAGE: Add screenshots/holdings.png -->

### 5. Positions & Orders

<!-- SPACE FOR IMAGE: Add screenshots/positions.png -->

<!-- SPACE FOR IMAGE: Add screenshots/orders.png -->

### 6. User Authentication

<!-- SPACE FOR IMAGE: Add screenshots/login.png and screenshots/signup.png -->

---

## 📌 Project Overview

Zerodha Clone is a full-stack stock trading web application developed to replicate the core user experience and selected functionalities of Zerodha's trading ecosystem.

The application consists of three major components:

- **Landing Page:** A responsive website featuring product information, pricing, support, and user authentication interfaces.
- **Trading Dashboard:** An interactive interface for viewing watchlists, holdings, positions, orders, and funds.
- **Backend Server:** A RESTful API responsible for authentication, database operations, portfolio management, and market data integration.

This project demonstrates practical implementation of frontend development, backend engineering, REST API integration, database management, authentication, and cloud deployment.

---

## ✨ Key Features

### 1. Landing Page

- Responsive and user-friendly interface.
- Home, About, Products, Pricing, and Support pages.
- Signup and Login interfaces.
- Navigation using React Router DOM.
- Responsive layouts and reusable components.

### 2. User Authentication & Security

- User registration and login.
- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookie-based token handling.
- Authentication middleware.
- Protected API routes.
- User verification through the `/me` endpoint.
- Secure logout functionality.

### 3. Trading Dashboard

- Interactive trading dashboard.
- Watchlist and market data display.
- Holdings management.
- Positions tracking.
- Orders management.
- Funds overview.
- Buy and Sell order functionality.

### 4. Portfolio & Order Management

- View stock holdings.
- Track trading positions.
- Manage buy and sell orders.
- Monitor available funds.
- Store and retrieve portfolio-related information.

### 5. Market Data Integration

- TejHQ API integration.
- Historical NSE market data.
- Backend market-data API.
- Market data testing using RELIANCE stock.

### 6. Data Visualization

- Interactive charts using Chart.js.
- React Chart.js 2 integration.
- Material UI components and icons.
- Visual representation of trading and portfolio information.

---

## 🛠️ Tech Stack

### Frontend Development

| Technology | Description |
|---|---|
| React.js | Component-based user interface |
| JavaScript (ES6+) | Application logic and interactivity |
| HTML5 | Web page structure |
| CSS3 | Styling and responsive layouts |
| React Router DOM | Client-side navigation |
| Axios | HTTP requests and API integration |
| Bootstrap | Responsive UI design |
| Material UI | UI components and icons |
| Chart.js | Data visualization |
| React Chart.js 2 | Chart integration with React |

### Backend Development

| Technology | Description |
|---|---|
| Node.js | JavaScript runtime environment |
| Express.js | Backend framework and REST API development |
| MongoDB | NoSQL database |
| Mongoose | MongoDB object modeling |
| dotenv | Environment variable configuration |
| CORS | Cross-origin resource sharing |
| body-parser | Request body parsing |

### Authentication & Security

| Technology | Purpose |
|---|---|
| bcrypt | Password hashing and verification |
| JSON Web Token (JWT) | Token-based authentication |
| cookie-parser | Cookie management |
| HTTP-only Cookies | Authentication token handling |
| Authentication Middleware | Protected API routes |

### API Integration & Testing

| Technology | Purpose |
|---|---|
| TejHQ API | Market data integration |
| Thunder Client | REST API testing |
| Jest | Unit testing framework |

### Development & Version Control

| Tool | Purpose |
|---|---|
| Visual Studio Code | Code editor |
| npm | Package management |
| Git | Version control |
| GitHub | Source code hosting |

---

## 🏗️ Project Architecture

The application follows a client-server architecture with separate frontend, dashboard, and backend applications.

- **Frontend:** Handles the landing page, navigation, and authentication interfaces.
- **Dashboard:** Manages the interactive trading interface and portfolio views.
- **Backend:** Handles API requests, authentication, business logic, and database operations.
- **Database:** MongoDB stores user and trading-related information.

---

## 📂 Project Structure

```text
Zerodha-Clone/
│
├── backend/
│   ├── middleware/
│   │   └── authMiddleware.js
│   │
│   ├── model/
│   │   ├── FundsModel.js
│   │   ├── HoldingsModel.js
│   │   ├── OrdersModel.js
│   │   ├── PositionsModel.js
│   │   └── UserModel.js
│   │
│   ├── schemas/
│   │   ├── FundsSchema.js
│   │   ├── HoldingsSchema.js
│   │   ├── OrdersSchema.js
│   │   └── PositionsSchema.js
│   │
│   ├── index.js
│   ├── package.json
│   └── package-lock.json
│
├── dashboard/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
│
├── frontend/
│   ├── public/
│   │   ├── font-awesome/
│   │   └── media/
│   ├── src/
│   │   ├── landingPage/
│   │   ├── App.js
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
│
├── screenshots/
│   └── (Application screenshots)
│
├── .gitignore
└── README.md
```

---

## 🔐 Authentication Flow

The application implements a cookie-based authentication mechanism using JWT and bcrypt.

### Authentication Process

1. **User Registration:** Users create an account through the Signup page.
2. **Password Hashing:** Passwords are hashed using bcrypt before being stored in MongoDB.
3. **User Login:** The backend verifies the submitted credentials.
4. **JWT Generation:** A JSON Web Token is generated after successful authentication.
5. **Cookie Storage:** The authentication token is stored in an HTTP-only cookie.
6. **Authentication Verification:** Middleware verifies the JWT for protected API requests.
7. **User Verification:** The `/me` endpoint checks the currently authenticated user.
8. **User Logout:** The authentication cookie is cleared during logout.

### Security Practices

- Password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only cookie handling.
- Protected backend API routes.
- Environment variables for sensitive configuration.
- Separation of frontend and backend responsibilities.

---

## 🔌 Backend API Endpoints

The backend provides RESTful API endpoints for authentication, portfolio management, trading operations, and market data.

| Endpoint | Method | Description |
|---|---|---|
| `/signup` | POST | Register a new user |
| `/login` | POST | Authenticate a user |
| `/logout` | POST | Logout the user |
| `/me` | GET | Verify authenticated user |
| `/allHoldings` | GET | Retrieve holdings |
| `/allPositions` | GET | Retrieve positions |
| `/newOrder` | POST | Create a buy/sell order |
| `/allOrders` | GET | Retrieve orders |
| `/funds` | GET | Retrieve funds information |
| `/market-data` | GET | Fetch market data |

**Note:** Authentication requirements and request parameters depend on the individual backend route configuration.

---

## ⚙️ Installation & Setup

### Prerequisites

Make sure the following tools are installed:

- Node.js and npm
- MongoDB or MongoDB Atlas
- Git
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone https://github.com/Krushna2656/Zerodha-Clone.git

cd Zerodha-Clone
```

### 2. Backend Setup

Open a terminal and navigate to the backend directory:

```bash
cd backend

npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `backend` directory.

Add the following configuration:

```env
PORT=3002
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_secret_key
TEJHQ_API_KEY=your_tejhq_api_key
```

Replace the placeholder values with your actual credentials.

**Important:** Use the exact environment variable names expected by your backend source code.

### 4. Start the Backend Server

From the backend directory:

```bash
npm start
```

Make sure MongoDB is connected and the backend server starts successfully.

### 5. Frontend Setup

Open a new terminal:

```bash
cd frontend

npm install

npm start
```

### 6. Dashboard Setup

Open another terminal:

```bash
cd dashboard

npm install

npm start
```

The frontend, dashboard, and backend run as separate applications.

---

## 🧪 API Testing

Thunder Client is used to test and validate backend REST API endpoints.

### Testing Coverage

- User signup and login.
- Logout and authentication verification.
- Protected API access.
- GET and POST requests.
- Holdings, Positions, Orders, and Funds endpoints.
- Market data API integration.
- API response status codes and error handling.

### Testing Tools

- **Thunder Client:** REST API testing.
- **Jest:** Unit testing framework.

---

## ☁️ Deployment & Hosting

The application is deployed using cloud hosting platforms.

| Component | Hosting Platform |
|---|---|
| Landing Page | Vercel |
| Trading Dashboard | Vercel |
| Backend Server | Render |
| Database | MongoDB Atlas |

### Deployment Links

- [Landing Page](https://zerodha-clone-ten-rosy.vercel.app/)
- [Trading Dashboard](https://zerodha-clone-nzwp.vercel.app/)
- [Backend API](https://zerodha-clone-backend-p54p.onrender.com/)

---

## 🔒 Environment Variables & Security

Sensitive configuration and credentials are managed through environment variables.

### Security Practices

- MongoDB connection strings are stored in environment variables.
- JWT secrets are kept private.
- API keys are not exposed in frontend code.
- `.env` files are excluded from GitHub using `.gitignore`.
- Passwords are hashed using bcrypt.
- HTTP-only cookies are used for authentication.

**Important:** Never commit `.env` files, database credentials, API keys, or authentication secrets to GitHub.

---

## 🎯 Project Objectives

The primary objectives of this project are:

- Build a full-stack web application using the MERN stack.
- Understand frontend and backend integration.
- Implement user authentication and authorization.
- Develop RESTful APIs using Express.js.
- Manage application data using MongoDB.
- Integrate external market data APIs.
- Implement interactive dashboards and data visualization.
- Deploy a full-stack application using cloud platforms.

---

## 🚀 Future Enhancements

Potential improvements for future versions include:

- Real-time stock price updates using WebSockets.
- Advanced stock charts and technical indicators.
- Improved portfolio analytics.
- Enhanced order history and filtering.
- Advanced search and stock discovery.
- Additional security and validation mechanisms.
- Improved mobile responsiveness.

---

## ⚠️ Disclaimer

This project is developed for educational and portfolio purposes. It is an independent application inspired by the user experience of Zerodha.

It is not affiliated with, endorsed by, or officially connected to Zerodha.

This project does not represent an actual brokerage service. Market data and trading functionality are subject to the implemented APIs and application logic. Do not use it for real-money trading.

---

## 👨‍💻 Developer

**Krushna Jadhav**

Full Stack Developer | Computer Engineering Student

- **GitHub:** [Krushna2656](https://github.com/Krushna2656)
- **Project Repository:** [Zerodha Clone](https://github.com/Krushna2656/Zerodha-Clone)

---

<p align="center">
  <b>Built with ❤️ using the MERN Stack</b>
  <br>
  <sub>Learning, Building, and Growing One Project at a Time.</sub>
</p>
