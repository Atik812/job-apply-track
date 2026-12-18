
import { Link, useSearchParams } from "react-router";
import { Briefcase, ArrowLeft } from "lucide-react";
import UserRegisterForm from "../../components/auth/UserRegisterForm";
import AccountTypeSelector, {
    type AccountType
} from "../../components/auth/AccountTypeSelector";
import ClientRegisterForm from "../../components/auth/ClientRegisterForm";
export default function Register() {

    const [searchParams, setSearchParams] = useSearchParams();

    const roleParam = searchParams.get("role");

    const selectedRole: AccountType | null =
        roleParam === "USER" || roleParam === "CLIENT"
            ? roleParam
            : null;

    const showForm =
        searchParams.get("step") === "form"
        && selectedRole !== null;

    function handleSelect(role: AccountType) {

        setSearchParams({
            role: role
        }, {
            replace: true
        });

    }

    function handleContinue() {

        if (!selectedRole) return;

        setSearchParams({
            role: selectedRole,
            step: "form"
        });

    }

    function handleBack() {

        if (!selectedRole) return;

        setSearchParams({
            role: selectedRole
        });

    }

    return (
        <section className="min-h-[80vh] bg-kite-bg
                            flex items-center justify-center
                            px-4 py-12">

            <div className={`w-full bg-white
                            border border-kite-border
                            rounded-md p-6 sm:p-10
                                        ${
                                        showForm && selectedRole === "CLIENT"
                                        ? "max-w-3xl"
                                                    : "max-w-2xl"
                                            }`}>

                <div className="text-center mb-8">

                    <Briefcase
                        size={42}
                        className="mx-auto text-kite-blue mb-4"
                    />

                    <h1 className="text-2xl font-medium
                                   text-kite-text">

                        Create your account

                    </h1>

                    <p className="text-kite-secondary text-sm mt-2">

                        {showForm
                            ? "Enter your details to create an account"
                            : "How would you like to use JobTrack AI?"}

                    </p>

                </div>

                {!showForm ? (

                    <AccountTypeSelector
                        selectedRole={selectedRole}
                        onSelect={handleSelect}
                        onContinue={handleContinue}
                    />

                ) : (

                    <div>

                        <button
                            type="button"
                            onClick={handleBack}
                            className="flex items-center gap-2
                                       text-kite-blue text-sm
                                       cursor-pointer mb-6"
                        >

                            <ArrowLeft size={16} />

                            Change account type

                        </button>

                        {selectedRole === "USER" ? (

                            <UserRegisterForm />

                        ) : (

                                <ClientRegisterForm />

                            )}

                    </div>

                )}

                <div className="border-t border-kite-border
                                mt-8 pt-6 text-center">

                    <p className="text-sm text-kite-secondary">

                        Already have an account?{" "}

                        <Link
                            to="/login"
                            className="text-kite-blue hover:underline"
                        >

                            Login

                        </Link>

                    </p>

                </div>

            </div>

        </section>
    );
}
