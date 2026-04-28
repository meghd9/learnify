import React from "react";
import Navbar from "../Navbar/Navbar";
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

const StudentRoute = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Main />} />
        <Route path='/login' element={<LogIn />} />
        <Route path='/register' element={<Register />} />
        <Route path='/protected' element={<Protected />} />
        <Route path='/assessment-quiz' element={<Quiz level='assessment' />} />
        <Route path='/goal' element={<SetGoal />} />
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
    </div>
  );
};

export default StudentRoute;
