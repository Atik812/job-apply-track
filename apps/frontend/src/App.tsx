
import { Routes, Route, Link } from "react-router";

import "./index.css";

import PublicLayout from "./layouts/PublicLayout";

import Home from "./pages/public/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";

import ProtectedRoute from "./routes/ProtectedRoute";
import RoleRoute from "./routes/RoleRoute";
import GuestRoute from "./routes/GuestRoute";
import DashboardRedirect from "./routes/DashboardRedirect";

import UserDashboard from "./pages/user/UserDashboard";
import ClientDashboard from "./pages/client/ClientDashboard";
import AdminDashboard from "./pages/admin/AdminDashboard";

import Unauthorized from "./pages/errors/Unauthorized";

import ResumeUpload from "./Resumeupload";


export function App() {

    return (

        <Routes>

            {/* Public routes */}

            <Route element={<PublicLayout />}>

                <Route index element={<Home />} />


                {/* Guest-only routes */}

                <Route element={<GuestRoute />}>

                    <Route
                        path="login"
                        element={<Login />}
                    />

                    <Route
                        path="register"
                        element={<Register />}
                    />

                </Route>

            </Route>


            {/* Protected routes */}

            <Route element={<ProtectedRoute />}>

                <Route
                    path="/dashboard"
                    element={<DashboardRedirect />}
                />


                {/* USER routes */}

                <Route
                    element={
                        <RoleRoute allowedRoles={["USER"]} />
                    }
                >

                    <Route
                        path="/user/dashboard"
                        element={<UserDashboard />}
                    />

                </Route>


                {/* CLIENT routes */}

                <Route
                    element={
                        <RoleRoute allowedRoles={["CLIENT"]} />
                    }
                >

                    <Route
                        path="/client/dashboard"
                        element={<ClientDashboard />}
                    />

                </Route>


                {/* ADMIN routes */}

                <Route
                    element={
                        <RoleRoute allowedRoles={["ADMIN"]} />
                    }
                >

                    <Route
                        path="/admin/dashboard"
                        element={<AdminDashboard />}
                    />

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

    );

}

export default App;


