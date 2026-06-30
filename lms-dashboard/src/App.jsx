import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import MyCourses from "./pages/MyCourses";
import CourseDetails from "./pages/CourseDetails";
import VideoLearning from "./pages/VideoLearning";
import LiveClasses from "./pages/LiveClasses";
import Assignments from "./pages/Assignments";
import Quiz from "./pages/Quiz";
import Certificates from "./pages/Certificates";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<Login />} />
<Route path="/register" element={<Register />} />
<Route path="/forgot-password" element={<ForgotPassword />} />
<Route path="/dashboard" element={<Dashboard />} />
<Route path="/my-courses" element={<MyCourses />} />
<Route path="/course-details" element={<CourseDetails />} />
<Route path="/video-learning" element={<VideoLearning />} />
<Route path="/live-classes" element={<LiveClasses />} />
<Route path="/assignments" element={<Assignments />} />
<Route path="/quiz" element={<Quiz />} />
<Route path="/certificates" element={<Certificates />} />
<Route path="/profile" element={<Profile />} />
<Route path="/settings" element={<Settings />} />
</Routes>
</BrowserRouter>
);
}

export default App;