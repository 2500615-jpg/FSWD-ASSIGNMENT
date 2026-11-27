// Name: [Your Name] | Registration No: [Your Reg No]
import React, { useState, useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import { CourseProvider, useCourses } from './context/CourseContext';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { LoginPage } from './pages/LoginPage';
import { CoursesPage } from './pages/CoursesPage';
import { MyCoursesPage } from './pages/MyCoursesPage';
import { ManagePage } from './pages/ManagePage';

function PortalContent() {
  const { user, role } = useAuth();
  const { statusMessage, setStatusMessage } = useCourses();
  const [activePage, setActivePage] = useState('courses');

  // Reset active page to 'courses' whenever user logs in or switches role
  useEffect(() => {
    if (user) {
      setActivePage('courses');
    }
  }, [user]);

  if (!user) {
    return <LoginPage />;
  }

  return (
    <div className="app-layout">
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-container">
        {statusMessage && (
          <div className={`alert alert-${statusMessage.type} toast-banner`} role="status">
            <span>{statusMessage.text}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setStatusMessage(null)}
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        )}

        {activePage === 'courses' && <CoursesPage />}
        {activePage === 'my-courses' && role === 'student' && <MyCoursesPage />}
        {activePage === 'manage' && role === 'admin' && <ManagePage />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CourseProvider>
          <PortalContent />
        </CourseProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
