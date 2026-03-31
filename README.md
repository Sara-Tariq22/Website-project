# Project Title
StudentOS: Unified Academic Dashboard

# Research Problem 
Students use too many different, disconnected apps to track their tasks and calculate their grades. This fragmentation causes stress, missed deadlines, and poor visibility into their actual academic standing. 

# Motivation 
A single, easy-to-use tool reduces anxiety and helps students prioritize. By combining a to-do list and a real-time GPA calculator into one clean interface, students can manage their entire workload effortlessly without a steep learning curve.

# Control Flow 
The app is a "Single Page Application" that works in three main steps:
1.  **Navigation:** The user clicks a tab; JavaScript hides the current section and displays the new one instantly without reloading the page.
2.  **Tasks:** The user types an assignment and clicks "Add." The code grabs that text and injects a new HTML list item (with a working "Delete" button) directly onto the screen.
3.  **Grades:** As the user types their grades and credits into the calculator, the system instantly multiplies them, finds the weighted average, and updates the final score on the screen in real-time.

# Implementation Strategy 
Built strictly with vanilla web technologies for maximum speed and simplicity:
*   **HTML (Structure):** Uses semantic tags to divide the app into clean, modular sections that are easy to expand later.
*   **CSS (UI/UX):** Creates a modern, "app-like" feel using Flexbox and Grid to keep everything aligned perfectly. It features smooth 0.2s transitions, soft rounded corners, and a professional system font stack.
*   **JavaScript (Logic):** Acts as the brain. It listens for clicks and typing, safely handles empty inputs to prevent math errors, and directly manipulates the DOM to update the screen instantly.
