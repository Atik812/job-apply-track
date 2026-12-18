
export function formatEnum(value: string): string {

    return value
        .toLowerCase()
        .split("_")
        .map(word =>
            word.charAt(0).toUpperCase() + word.slice(1)
        )
        .join(" ");

}


export function formatSalary(
    min: number | null,
    max: number | null,
    currency = "INR"
): string {

    if (min == null && max == null) {
        return "Not disclosed";
    }

    function formatAmount(amount: number) {

        if (currency === "INR") {

            return `₹${Number(
                (amount / 100000).toFixed(2)
            )} LPA`;

        }

        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency,
            maximumFractionDigits: 0
        }).format(amount) + " / year";

    }

    if (min != null && max != null) {

        if (min === max) {
            return formatAmount(min);
        }

        return `${formatAmount(min)} – ${formatAmount(max)}`;

    }

    if (min != null) {
        return `From ${formatAmount(min)}`;
    }

    return `Up to ${formatAmount(max!)}`;

}


export function formatExperience(
    min: number | null,
    max: number | null
): string {

    if (min == null && max == null) {
        return "Not specified";
    }

    if (min === 0 && max === 0) {
        return "Fresher";
    }

    if (min != null && max != null) {

        if (min === max) {
            return `${min} years`;
        }

        return `${min}–${max} years`;

    }

    if (min != null) {
        return `${min}+ years`;
    }

    return `Up to ${max} years`;

}


export function formatDate(value: string): string {

    return new Date(value).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}
