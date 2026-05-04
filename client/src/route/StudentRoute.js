import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import { Route, Routes } from "react-router-dom";
import Main from "../pages/Main/Main";
import Content from "../pages/Content/Content";
import LogIn from "../pages/LogIn/LogIn";
import Register from "../pages/Register/Register";
import ProtectedRoute from "./ProtectedRoute";
import Protected from "../pages/Protected/Protected";
import Certificate from "../components/Certificate/Certificate";
import Welcome from "../pages/Welcome/Welcome";
import Quiz from "../components/Quiz/Quiz";
import SetGoal from "../pages/SetGoal/SetGoal";
import LegalPage from "../pages/Legal/LegalPage";
import About from "../pages/About/About";
import "./style.css";

const StudentRoute = () => {
  return (
    <div className="student-shell">
      <Navbar />
      <main className="student-shell-main">
        <Routes>
          <Route path='/' element={<Main />} />
          <Route path='/about' element={<About />} />
          <Route path='/login' element={<LogIn />} />
          <Route path='/register' element={<Register />} />
          <Route path='/protected' element={<Protected />} />
          <Route path='/goal' element={<SetGoal />} />
          <Route path='/privacy' element={<LegalPage type='privacy' />} />
          <Route path='/terms' element={<LegalPage type='terms' />} />
          <Route path='/cookies' element={<LegalPage type='cookies' />} />
          <Route path='/accessibility' element={<LegalPage type='accessibility' />} />
          <Route
            path='/assessment-quiz'
            element={
              <ProtectedRoute>
                <Quiz level='assessment' />
              </ProtectedRoute>
            }
          />
          <Route
            path='/content'
            element={
              <ProtectedRoute>
                <Content />
              </ProtectedRoute>
            }
          />
          <Route
            path='/certificate'
            element={
              <ProtectedRoute>
                <Certificate />
              </ProtectedRoute>
            }
          />
          <Route
            path='/welcome'
            element={
              <ProtectedRoute>
                <Welcome />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
      <Footer />
    </div>
  );
};

export default StudentRoute;
