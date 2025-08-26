# SpendWise - Personal Spending Tracker

A simple web application to help you track and manage your personal spending.

## Features

*   Add new spending entries with description, amount, category, and date.
*   View a summary of your total and filtered spending.
*   Filter spending entries by month, category, and search keyword.
*   Delete individual spending entries.
*   Visualize spending distribution by category using a pie chart.

## Tech Stack

### Backend
*   **Language:** Go
*   **Framework:** Standard Library (`net/http`)
*   **Database:** MongoDB (via MongoDB Atlas)
*   **Dependency Management:** Go Modules

### Frontend
*   **Library:** React (with Vite)
*   **UI Framework:** Material-UI (MUI)
*   **Charting Library:** Recharts
*   **Dependency Management:** pnpm

## Local Setup & Installation

### Prerequisites

*   [Go](https://golang.org/doc/install) (version 1.24 or higher recommended)
*   [Node.js](https://nodejs.org/en/download/) (LTS version recommended)
*   [pnpm](https://pnpm.io/installation)

### Backend (spending-tracker-api)

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/tintin4303/spendwise2.git # Replace with your repo URL
    cd spendwise2/spending-tracker-api
    ```
2.  **Set up MongoDB Atlas:**
    *   Create a free MongoDB Atlas account and cluster.
    *   Configure a database user and whitelist your IP address (or `0.0.0.0/0` for Render deployment).
    *   Obtain your MongoDB connection string.
3.  **Configure Environment Variable:**
    *   Create a `.env` file in the `spending-tracker-api` directory:
        ```
        MONGODB_URI="YOUR_MONGODB_CONNECTION_STRING"
        ```
    *   Replace `YOUR_MONGODB_CONNECTION_STRING` with your actual connection string.
4.  **Run the backend:**
    ```bash
    go run .
    ```
    The API will run on `http://localhost:8080`.

### Frontend (spending-tracker-app)

1.  **Navigate to the frontend directory:**
    ```bash
    cd ../spending-tracker-app
    ```
2.  **Install dependencies:**
    ```bash
    pnpm install
    ```
3.  **Run the frontend:**
    ```bash
    pnpm run dev
    ```
    The frontend will run on `http://localhost:5173` (or another available port).

## Deployment

This application is designed for full-stack deployment on platforms like [Render](https://render.com/). The backend is deployed as a Web Service and the frontend as a Static Site, connected via environment variables.

---
