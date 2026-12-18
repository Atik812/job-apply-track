
import { Routes, Route, Link } from "react-router";

import "./index.css";

import PublicLayout from "./layouts/PublicLayout";
import UserLayout from "./layouts/UserLayout";
import Home from "./pages/public/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import Jobs from "./pages/user/Jobs";
import ApplyJob from "./pages/user/ApplyJob";
import JobDetails from "./pages/user/JobDetails";
import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import GuestRoute from "./routes/GuestRoute";
import DashboardRedirect from "./routes/DashboardRedirect";
import ClientLayout from "./layouts/ClientLayout";
import CreateJob from "./pages/client/CreateJob";
import JobApplicants from "./pages/client/JobApplicants";
import AdminLayout from "./layouts/AdminLayout";



import Recruiters from "./pages/admin/Recruiters";

import RecruiterDetails from "./pages/admin/RecruiterDetails";
import ApplicantDetails from "./pages/client/ApplicantDetails";
import MyJobs from "./pages/client/MyJobs";

import ClientJobDetails from "./pages/client/ClientJobDetails";
import VerifiedClientRoute from "./routes/VerifiedClientRoute";
import UserDashboard from "./pages/user/UserDashboard";
import ClientDashboard from "./pages/client/ClientDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import Unauthorized from "./pages/errors/Unauthorized";

import ResumeUpload from "./Resumeupload";
import ApplicationDetails from "./pages/user/ApplicationDetails";
import Applications from "./pages/user/Applications";


export function App() {

    return (

      <>
      
   <Routes>

    {/* Public routes */}

    <Route element={<PublicLayout />}>

        <Route index element={<Home />} />

        {/* Guest-only routes */}

        <Route element={<GuestRoute />}>

            <Route path="login" element={<Login />} />

            <Route path="register" element={<Register />} />

        </Route>

    </Route>


    {/* Protected routes */}

    <Route element={<ProtectedRoute />}>

        <Route
            path="/dashboard"
            element={<DashboardRedirect />}
        />


        {/* USER routes */}

        <Route element={<RoleRoute allowedRoles={["USER"]} />}>

            <Route element={<UserLayout />}>

                <Route
                    path="/user/dashboard"
                    element={<UserDashboard />}
                />

                <Route
                    path="/user/jobs"
                    element={<Jobs />}
                />

                <Route
                    path="/user/jobs/:jobId"
                    element={<JobDetails />}
                />

                <Route
                    path="/user/jobs/:jobId/apply"
                    element={<ApplyJob />}
                />

                <Route
                    path="/user/applications"
                    element={<Applications />}
                />

                <Route
                    path="/user/applications/:applicationId"
                    element={<ApplicationDetails />}
                />

            </Route>

        </Route>


        {/* CLIENT routes */}

        <Route element={<RoleRoute allowedRoles={["CLIENT"]} />}>

            <Route element={<ClientLayout />}>

                <Route
                    path="/client/dashboard"
                    element={<ClientDashboard />}
                />

                <Route element={<VerifiedClientRoute />}>

                    <Route
                        path="/client/jobs"
                        element={<MyJobs />}
                    />

                    <Route
                        path="/client/jobs/create"
                        element={<CreateJob />}
                    />

                    <Route
                        path="/client/jobs/:jobId"
                        element={<ClientJobDetails />}
                    />

                    <Route
                        path="/client/jobs/:jobId/applications"
                        element={<JobApplicants />}
                    />

                    <Route
                        path="/client/applications/:applicationId"
                        element={<ApplicantDetails />}
                    />

                </Route>

            </Route>

        </Route>


        {/* ADMIN routes */}

        <Route element={<RoleRoute allowedRoles={["ADMIN"]} />}>

            <Route element={<AdminLayout />}>

                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/recruiters"
                    element={<Recruiters />}
                />

                <Route
                    path="/admin/recruiters/:clientId"
                    element={<RecruiterDetails />}
                />

            </Route>

        </Route>

    </Route>


    {/* Unauthorized access */}

    <Route
        path="/unauthorized"
        element={<Unauthorized />}
    />


    {/* Existing resume testing page */}

    {process.env.NODE_ENV !== "production" && (

        <Route
            path="/resume-test"
            element={<ResumeUpload />}
        />

    )}


    {/* Page not found */}

    <Route
        path="*"
        element={
            <div className="min-h-screen
                            flex flex-col
                            items-center
                            justify-center
                            bg-kite-bg gap-4">

                <h1 className="text-5xl
                               font-medium
                               text-kite-text">
                    404
                </h1>

                <p className="text-kite-secondary">
                    Page not found
                </p>

                <Link
                    to="/"
                    className="bg-kite-blue
                               hover:bg-kite-blue-hover
                               text-white px-6 py-2
                               rounded-md"
                >
                    Go to homepage
                </Link>

            </div>
        }
    />

</Routes>

      </>
    );

}

export default App;


