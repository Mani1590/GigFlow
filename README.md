# GigFlow - Freelance Marketplace

GigFlow is a full-stack freelance marketplace application where clients can post gigs and freelancers can bid on them. It features secure authentication, real-time notifications, and a streamlined hiring process.

## 🚀 Features

-   **User Authentication**: Secure Login & Registration with HttpOnly Cookies (JWT).
-   **Gig Management**: Post jobs with details (Title, Description, Budget).
-   **Search & Discover**: Browse open gigs and search by title.
-   **Bidding System**: Freelancers can place bids on open gigs.
-   **Dashboard**:
    -   **Clients**: View posted gigs and manage incoming bids.
    -   **Freelancers**: Track active bids and status.
-   **Hiring Logic**: Clients can hire freelancers. This automatically:
    -   Marks the Gig as `Assigned`.
    -   Marks the selected Bid as `Hired`.
    -   Rejects all other bids for that gig.
-   **Real-time Notifications**: Freelancers receive instant alerts (via Socket.io) when they are hired.
-   **Enhanced UI/UX**:
    -   **SweetAlert2 Integration**: Replaced all native browser `alert()` and `confirm()` prompts with **SweetAlert2** for a polished, professional user experience.
    -   **Contextual Feedback**: Success messages (e.g., "Bid Placed", "Hired"), Error alerts (e.g., "Session Expired"), and Confirmation dialogs ("Are you sure you want to hire?") are now visually rich and responsive.
    -   **Toast Notifications**: Real-time updates appear as non-intrusive toast notifications.

## 🛠️ Tech Stack

-   **Frontend**: React.js (Vite), Tailwind CSS, Socket.io-client, Axios, SweetAlert2.
-   **Backend**: Node.js, Express.js, MongoDB (Mongoose), Socket.io, JWT.
-   **Database**: MongoDB (Local or Atlas).

## 📋 Prerequisites

-   [Node.js](https://nodejs.org/) (v14+ recommended)
-   [MongoDB](https://www.mongodb.com/try/download/community) (Running locally on default port `27017`)

## ⚙️ Installation & Setup

### 1 Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

Ensure your local MongoDB is running. The app uses the default URI: `mongodb://localhost:27017/gigflow`.
(You can configure this in `backend/.env` if needed).

Start the backend server:

```bash
npm start
```

> The server will run on `http://localhost:5000`

### 2 Frontend Setup

Open a new terminal, navigate to the frontend directory, and install dependencies:

```bash
cd frontend
npm install
```

Start the React development server:

```bash
npm run dev
```

> The frontend will run on `http://localhost:5173`

## 🔗 Application Links

-   **Frontend (App)**: [http://localhost:5173](http://localhost:5173)
-   **Backend (API)**: [http://localhost:5000](http://localhost:5000)

## 🧪 Usage Guide

1.  **Register**: Create two accounts (e.g., one Client, one Freelancer).
2.  **Post a Gig**: Log in as the Client and use the "Post a Gig" button.
3.  **Bid**: Log in as the Freelancer, browse/search for the gig, and place a bid.
4.  **Hire**: Log in back as the Client, go to your Dashboard or the Gig page, and click "Hire" on the freelancer's bid.
5.  **Notification**: The Freelancer will receive a real-time alert!
