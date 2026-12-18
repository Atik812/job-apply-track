
import {
    UserRound,
    Building2,
    Circle,
    CircleCheck,
    ArrowRight
} from "lucide-react";

export type AccountType = "USER" | "CLIENT";

interface AccountTypeSelectorProps {
    selectedRole: AccountType | null;
    onSelect: (role: AccountType) => void;
    onContinue: () => void;
}

const accountTypes = [
    {
        role: "USER" as const,
        icon: UserRound,
        title: "Job seeker",
        description:
            "Find jobs, apply with your resume and track applications."
    },
    {
        role: "CLIENT" as const,
        icon: Building2,
        title: "Recruiter",
        description:
            "Publish job openings and manage candidate applications."
    }
];

export default function AccountTypeSelector({
    selectedRole,
    onSelect,
    onContinue
}: AccountTypeSelectorProps) {

    return (
        <div className="space-y-6">

            <div className="grid grid-cols-1
                            sm:grid-cols-2 gap-4">

                {accountTypes.map((account) => {

                    const Icon = account.icon;

                    const isSelected =
                        selectedRole === account.role;

                    return (
                        <button
                            key={account.role}
                            type="button"
                            onClick={() => onSelect(account.role)}
                            aria-pressed={isSelected}
                            className={`relative text-left p-6
                                border rounded-md bg-white
                                cursor-pointer transition-colors
                                ${
                                    isSelected
                                    ? "border-kite-blue bg-kite-blue-light"
                                    : "border-kite-border hover:border-kite-blue"
                                }`}
                        >

                            <div className="absolute top-4 right-4">

                                {isSelected ? (
                                    <CircleCheck
                                        size={20}
                                        className="text-kite-blue"
                                    />
                                ) : (
                                    <Circle
                                        size={20}
                                        className="text-kite-muted"
                                    />
                                )}

                            </div>

                            <Icon
                                size={36}
                                className="text-kite-blue mb-5"
                            />

                            <h2 className="text-lg font-medium
                                           text-kite-text">

                                {account.title}

                            </h2>

                            <p className="text-sm text-kite-secondary
                                          mt-3 leading-relaxed">

                                {account.description}

                            </p>

                        </button>
                    );
                })}

            </div>

            <button
                type="button"
                disabled={!selectedRole}
                onClick={onContinue}
                className="w-full bg-kite-blue text-white
                           hover:bg-kite-blue-hover
                           rounded-md py-3 flex items-center
                           justify-center gap-2
                           transition-colors cursor-pointer
                           disabled:opacity-50
                           disabled:cursor-not-allowed"
            >

                {selectedRole === "USER"
                    ? "Continue as job seeker"
                    : selectedRole === "CLIENT"
                    ? "Continue as recruiter"
                    : "Select an account type"}

                <ArrowRight size={18} />

            </button>

        </div>
    );
}
