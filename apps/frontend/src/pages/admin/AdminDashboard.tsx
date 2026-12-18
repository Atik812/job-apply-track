
import { ShieldCheck } from "lucide-react";
import LogoutButton from "../../components/auth/LogoutButton";
import { useAuth } from "../../hooks/useAuth";


export default function AdminDashboard() {

    const { user } = useAuth();

    return (

        <section className="min-h-screen bg-kite-bg p-6">

            <div className="max-w-6xl mx-auto">

                <div className="bg-white
                                border border-kite-border
                                rounded-md p-6">

                    <ShieldCheck
                        size={36}
                        className="text-kite-blue mb-4"
                    />

                    <h1 className="text-2xl font-medium
                                   text-kite-text">

                        Admin Dashboard

                    </h1>

                    <p className="mt-2 text-kite-secondary">

                        Welcome, {user?.name}

                    </p>

                    <p className="mt-2 text-sm
                                  text-kite-muted">

                        Verify recruiters and manage
                        platform operations.

                    </p>

                    <LogoutButton className="mt-6" />

                </div>

            </div>

        </section>

    );

}
