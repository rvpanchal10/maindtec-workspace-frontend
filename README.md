# MAindTec - Project Workspace 🚀

This workspace allows users to view a list of projects, chat with projects or files, and manage their user profile.

## Getting Started 🏁

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/rvpanchal10/maindtec-workspace-frontend.git
    ```
2.  **Navigate to the project directory:**
    ```bash
    cd maindtec-workspace-frontend
    ```
3.  **Install dependencies:**
    ```bash
    npm install
    ```
4.  **Run the development server:**
    ```bash
    npm run dev
    ```

The application should now be running on [http://localhost:3000](http://localhost:3000).

## Available Scripts

In the project directory, you can run:

| Script        | Description                                                                    |
| :------------ | :----------------------------------------------------------------------------- |
| `npm run dev`   | Runs the app in development mode.                                              |
| `npm run build` | Builds the app for production.                                                 |
| `npm run start` | Starts the production server.                                                  |
| `npm run lint`  | Runs the ESLint linter to find and fix problems in the code.                   |

## Testing 🧪

This project uses Cypress for end-to-end testing.

### Running Tests

* **To run the interactive Cypress Test Runner:**
    First, ensure your development server is running in a separate terminal (`npm run dev`). Then run:
    ```bash
    npm run cy:run
    ```

* **To open the interactive Cypress Test Runner:**
    First, ensure your development server is running in a separate terminal (`npm run dev`). Then run:
    ```bash
    npm run cy:open
    ```