import { LoaderCircle } from "lucide-react";

interface PageLoaderProps {
    message?: string;
}

export default function PageLoader({
    message = "Loading..."
}: PageLoaderProps) {

    return (
        <div
            role="status"
            className="min-h-screen flex flex-col
                       items-center justify-center
                       bg-kite-bg gap-4"
        >

            <LoaderCircle
                size={36}
                className="animate-spin text-kite-blue"
            />

            <p className="text-sm text-kite-secondary">
                {message}
            </p>

        </div>
    );
}