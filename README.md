# Student Course Portal (CS-301L)
**Name:** [Your Name]  
**Registration No:** [Your Reg No]  
**Institution:** Air University  
**Instructor:** Raja Faisal Umar  

## Project Overview
A React + Vite single-page application for managing university course enrolments without a backend. Data is initially loaded via `fetch` from `public/courses.json`, and all user state changes (enrolments, added/deleted courses, authentication, and theme preferences) are persisted in `localStorage`.

## Setup & Run Instructions
1. Extract the project folder (`course-portal/`).
2. Open a terminal inside the `course-portal` directory.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```
5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## Sample Login Credentials
| Role | Username | Password |
| :--- | :--- | :--- |
| **Admin** | `admin` | `admin123` |
| **Student 1** | `ali` | `ali123` |
| **Student 2** | `sara` | `sara123` |

## Features Implemented
- **Role-Based Navigation:** State-driven page switching (Login, All Courses, My Courses, Manage Courses) with zero prop drilling via React Context API.
- **Custom Hooks:**
  - `useFetch`: Fetches initial course catalog with loading and error states.
  - `useLocalStorage`: Synchronizes state seamlessly with browser `localStorage`.
  - `useDebounce` *(Bonus)*: Debounces search input to optimize filtering performance.
- **State Management:** `useReducer` handles immutable state updates for enrolling, dropping, adding, and deleting courses.
- **Performance Optimization:** `useMemo` for filtered courses and total enrolled credits; `React.memo` and `useCallback` on `CourseCard`.
- **Bonus Features:** Dark/Light theme toggle using `ThemeContext` + third custom hook (`useDebounce`).
