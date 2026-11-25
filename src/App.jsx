
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useState } from "react";

// Authentication Components
import Register from "./Register";
import Login from "./Login";
import Header from "./Header";

// Admin Components
import AdminLanding from "./admin/AdminLanding";
import AllUser from "./admin/AllUser";
import AllFaculty from "./admin/AllFaculty";
import EventCreate from "./admin/EventCreate";
import AllEvent from "./admin/AllEvent";
import AdminAllClub from "./admin/AdminAllClub";

// Faculty Components
import FacultyLanding from "./faculty/FacultyLanding";

// Student Components
import StudentLanding from "./student/StudentLanding";
import CreateClub from "./student/CreateClub";
import AllClubs from "./student/AllClubs";
import ViewClub from "./student/ViewClubs";
import StudentClubChat from "./student/StudentClubChat";
import AdminProfile from "./admin/AdminProfile";
import FacultyProfile from "./faculty/FacultyProfile";
import StudentProfile from "./student/StudentProfile";
import Landing from "./Landing";
import AllPosts from "./AllPost";

function App() {

    // Restore login status after page refresh
    const [IsLoggedIn, setIsLoggedin] = useState(
        Boolean(localStorage.getItem("userid"))
    );

    // Restore user role after page refresh
    const [role, setRole] = useState(
        localStorage.getItem("role") || ""
    );

    return (
        <BrowserRouter>

            {/* Common Header */}
            <Header
                IsLoggedIn={IsLoggedIn}
                role={role}
                handleLogin={setIsLoggedin}
                handleRole={setRole}
            />

            {/* Application Routes */}
            <Routes>

                {/* Login and Registration */}
                <Route path="/" element={<Landing />} />
                <Route
                    path="/login"
                    element={
                        <Login
                            handleIsLoggedin={setIsLoggedin}
                            handleRole={setRole}
                        />
                    }
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Admin Routes */}
                <Route
                    path="/admin"
                    element={<AdminLanding />}
                />

                <Route
                    path="/allStudent"
                    element={<AllUser />}
                />

                <Route
                    path="/allFaculty"
                    element={<AllFaculty />}
                />

                <Route
                    path="/eventCreate"
                    element={<EventCreate />}
                />

                <Route
                    path="/allEvent"
                    element={<AllEvent />}
                />

                <Route
                    path="/adminAllClub"
                    element={<AdminAllClub />}
                />

                {/* Faculty Routes */}
                <Route
                    path="/faculty"
                    element={<FacultyLanding />}
                />

                {/* Student Routes */}
                <Route
                    path="/student"
                    element={<StudentLanding />}
                />

                <Route
                    path="/createClub"
                    element={<CreateClub />}
                />

                <Route
                    path="/allClub"
                    element={<AllClubs />}
                />

                <Route
                    path="/club/:id"
                    element={<ViewClub />}
                />

          
                <Route
                    path="/student/club-chat"
                    element={<StudentClubChat />}
                />

                <Route
                    path="/adminProfile"
                    element={<AdminProfile />}
                />

                <Route
                    path="/facultyProfile"
                    element={<FacultyProfile />}
                />

                <Route
                    path="/studentProfile"
                    element={<StudentProfile />}
                />
                <Route
                    path="/allPosts"
                    element={<AllPosts />}
                />

            </Routes>
            

        </BrowserRouter>
    );
}

export default App;
