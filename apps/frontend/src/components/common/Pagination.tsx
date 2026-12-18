
import {
    ChevronLeft,
    ChevronRight
} from "lucide-react";


interface PaginationProps {

    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    disabled?: boolean;

}


export default function Pagination({

    currentPage,
    totalPages,
    onPageChange,
    disabled = false

}: PaginationProps) {

    if (totalPages <= 1) {
        return null;
    }

    const buttonClass =
        "flex items-center gap-2 px-4 py-2 " +
        "border border-kite-border rounded-md " +
        "bg-white text-sm text-kite-secondary " +
        "cursor-pointer disabled:opacity-40 " +
        "disabled:cursor-not-allowed";

    return (

        <nav
            aria-label="Pagination"
            className="flex flex-wrap items-center
                       justify-center gap-4 py-4"
        >

            <button
                type="button"
                disabled={disabled || currentPage <= 1}
                onClick={() =>
                    onPageChange(currentPage - 1)
                }
                className={buttonClass}
            >

                <ChevronLeft size={17} />

                Previous

            </button>


            <span className="text-sm text-kite-secondary">

                Page {currentPage} of {totalPages}

            </span>


            <button
                type="button"
                disabled={
                    disabled ||
                    currentPage >= totalPages
                }
                onClick={() =>
                    onPageChange(currentPage + 1)
                }
                className={buttonClass}
            >

                Next

                <ChevronRight size={17} />

            </button>

        </nav>

    );

}
