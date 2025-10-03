# 🧑‍💻 React Internship Challenge: User Management App

This project is my solution to the React Internship Challenge. It's a small **User Management Application** built to demonstrate core React concepts such as **components, state management, routing, forms, and data fetching**.

The application was developed strictly following the provided requirements, ensuring robust functionality and basic UI responsiveness using Bootstrap.

##  Technologies Used

| Category | Technology | Rationale / Why I Used It |
| :--- | :--- | :--- |
| **Framework** | **React** (via Vite) | For building a modern, fast, and scalable user interface. |
| **Language** | **TypeScript** | Used for strong type checking across the entire application, which helps catch errors early and improves code maintainability. |
| **Styling** | **Bootstrap 5** | To achieve a clean, professional, and mobile-friendly UI quickly, utilizing pre-built components and utility classes. |
| **Routing** | **React Router DOM** | Essential for handling client-side navigation between the list page and the detail page. |
| **Data Source** | `jsonplaceholder.typicode.com/users` | Used for fetching the initial list of user data. |

##  Implemented Features

The project successfully implements all the core features and bonus items required by the challenge:

### 1. User List Display
* **Data Fetching:** Initial users are fetched from the external API using the native **`fetch`** function within a **`useEffect`** hook.
* **Display:** Users are displayed efficiently in a clean, card-based layout showing their **name, email, and company**.

### 2. Search and Sorting
* **Client-Side Search:** Real-time search functionality allows users to filter the list instantly by **name** or **email**.
* **Sorting (BONUS):** Users can sort the displayed list alphabetically by **Name** or **Email** to enhance data navigation.

### 3. User Details Page
* **Routing:** Clicking on any user card navigates the user to a dedicated details page (e.g., `/user/1`) handled by **React Router**.
* **Data Display:** This page shows the user's detailed information including their **address, phone, and website**.

### 4. Add New User
* **Form Implementation:** A dedicated component (`AddUserForm`) manages local state for user input.
* **Validation:** Basic client-side validation is enforced, requiring **Name** and **Email** to be filled before submission.
* **State Update:** Upon successful submission, the new user object is added to the **top of the local user list** state.

##  How to Run the Project Locally

Follow these steps to quickly clone and run the application on your machine:



1.  **Install Dependencies:**
    ```bash
    npm install
    # or
    yarn install
    ```

2.  **Start the Development Server:**
    ```bash
    npm run dev
    # or
    yarn dev
    ```

The application should now be accessible in your web browser (usually at `http://localhost:5173`).