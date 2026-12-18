
import { Building2 } from "lucide-react";
import LogoutButton from "../../components/auth/LogoutButton";
import { useAuth } from "../../hooks/useAuth";


export default function ClientDashboard() {

    const { user } = useAuth();

    return (

        <section className="min-h-screen bg-kite-bg p-6">

            <div className="max-w-6xl mx-auto">

                <div className="bg-white
                                border border-kite-border
                                rounded-md p-6">

                    <Building2
                        size={36}
                        className="text-kite-blue mb-4"
                    />

                    <h1 className="text-2xl font-medium
                                   text-kite-text">

                        Recruiter Dashboard

                    </h1>

                    <p className="mt-2 text-kite-secondary">

                        Welcome, {user?.name}

                    </p>

                    <p className="mt-2 text-sm
                                  text-kite-muted">

                        Publish jobs and manage applications.

                    </p>


                    {/* Recruiter verification status */}

                    <div className="mt-5 flex items-center
                                    gap-2 text-sm">

                        <span>Verification status:</span>

                        <span className={
                            user?.verificationStatus === "VERIFIED"
                                ? "text-kite-green"
                                : user?.verificationStatus === "REJECTED"
                                    ? "text-kite-red"
                                    : "text-kite-orange"
                        }>

                            {user?.verificationStatus ?? "UNKNOWN"}

                        </span>

                    </div>


                    <LogoutButton className="mt-6" />

                </div>

            </div>

        </section>

    );

}
