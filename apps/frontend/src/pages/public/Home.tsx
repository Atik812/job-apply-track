import { useState } from "react";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowUpRight, MapPin, Search } from "lucide-react";
import { api } from "../../api/axios";
import { useAuth } from "../../hooks/useAuth";
import { formatEnum, formatDate, formatSalary } from "../../utils/formatJob";

type Opening = {
    id: string; title: string; company: string; category: string;
    location: string | null; workMode: string; employmentType: string;
    minSalary: number | null; maxSalary: number | null; currency: string; createdAt: string;
};

const initial = { search: "", location: "", page: 1 };
const button = "rounded border border-kite-border px-4 py-2 text-sm enabled:hover:border-kite-blue disabled:opacity-40";

export default function Home() {
    const { user } = useAuth();
    const [filters, setFilters] = useState(initial);
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const list = useQuery({
        queryKey: ["public-jobs", filters],
        queryFn: async ({ signal }) => (await api.get<{ jobs: Opening[]; hasNext: boolean }>(
            "/public/jobs", { params: filters, signal }
        )).data,
        retry: 1
    });

    function clear() {
        setSearch("");
        setLocation("");
        setFilters(initial);
    }

    return (
        <section className="mx-auto max-w-6xl px-5 py-10 text-kite-text md:py-14">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Find a job</h1>
                <p className="text-sm text-kite-secondary">Showing open roles, newest first</p>
            </div>
            <form role="search" className="mt-7 grid gap-3 md:grid-cols-[1.5fr_1fr_auto]"
                onSubmit={event => {
                    event.preventDefault();
                    setFilters({ search: search.trim(), location: location.trim(), page: 1 });
                }}>
                <label className="flex items-center gap-3 rounded border border-kite-border bg-white px-4 focus-within:border-kite-blue">
                    <Search size={18} aria-hidden="true" />
                    <input className="w-full py-3 outline-none" type="search" aria-label="Job title, company or category"
                        placeholder="Job title, company or category" maxLength={100} value={search} onChange={e => setSearch(e.target.value)} />
                </label>
                <label className="flex items-center gap-3 rounded border border-kite-border bg-white px-4 focus-within:border-kite-blue">
                    <MapPin size={18} aria-hidden="true" />
                    <input className="w-full py-3 outline-none" aria-label="Location"
                        placeholder="City or location" maxLength={100} value={location} onChange={e => setLocation(e.target.value)} />
                </label>
                <button className="rounded bg-kite-blue-hover px-8 py-3 font-medium text-white hover:bg-blue-800">Search jobs</button>
            </form>
            <div className="mb-3 mt-10 flex items-center justify-between gap-3">
                <h2 className="text-lg font-medium">{filters.search || filters.location ? "Search results" : "Latest openings"}</h2>
                {(filters.search || filters.location) && <button className="text-sm text-kite-blue-hover" onClick={clear}>Clear filters</button>}
            </div>
            <div aria-live="polite" className="divide-y divide-kite-border border-y border-kite-border">
                {list.isPending ? <p className="py-8">Loading openings…</p>
                    : list.isError ? <p className="py-8">Couldn’t load jobs. <button className="text-kite-blue-hover underline" onClick={() => void list.refetch()}>Retry</button></p>
                    : !list.data.jobs.length ? <p className="py-8">{filters.search || filters.location ? "No matches. Try a broader title or remove the location." : "No openings on this page right now."}</p>
                    : list.data.jobs.map(job => (
                        <article key={job.id} className="grid items-center gap-3 py-5 md:grid-cols-[1.5fr_1fr_auto]">
                            <div className="min-w-0 break-words">
                                <h3 className="text-lg font-medium">{job.title}</h3>
                                <p className="mt-1 text-sm text-kite-secondary">{job.company} · {job.location || formatEnum(job.workMode)}</p>
                                <p className="mt-1 text-sm text-kite-secondary">{job.category} · {formatEnum(job.employmentType)}{job.location && " · " + formatEnum(job.workMode)}</p>
                            </div>
                            <div className="text-sm">
                                {(job.minSalary != null || job.maxSalary != null) &&
                                    <p className="mb-1 font-medium">{formatSalary(job.minSalary, job.maxSalary, job.currency)}</p>}
                                <p className="text-kite-secondary">Posted {formatDate(job.createdAt)}</p>
                            </div>
                            {user && user.role !== "USER" ? <span className="text-sm text-kite-secondary">Candidate access only</span> :
                                <Link to={`/user/jobs/${job.id}`} className="flex items-center gap-1 text-sm font-medium text-kite-blue-hover hover:underline">
                                    {user ? "View job" : "Log in to view"} <ArrowUpRight size={16} />
                                </Link>}
                        </article>
                    ))}
            </div>
            {(filters.page > 1 || list.data?.hasNext) && (
                <div className="mt-5 flex items-center justify-end gap-4">
                    <button className={button} disabled={filters.page === 1} onClick={() => setFilters({ ...filters, page: filters.page - 1 })}>Previous</button>
                    <span className="text-sm">Page {filters.page}</span>
                    <button className={button} disabled={!list.data?.hasNext} onClick={() => setFilters({ ...filters, page: filters.page + 1 })}>Next</button>
                </div>
            )}
        </section>
    );
}
