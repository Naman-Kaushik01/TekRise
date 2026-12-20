
import { useState } from "react";

import {
  Search,
  BriefcaseBusiness,
  MapPin,
  Clock,
  ArrowUpRight,
  ChevronDown,
  Building2,
  SearchX,
} from "lucide-react";

import {
  jobs,
  jobDepartments,
  jobTypes,
} from "../../data/jobs";

const JobOpenings = () => {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [jobType, setJobType] = useState("All");
  const [expandedJob, setExpandedJob] = useState(null);

  // Only display active vacancies
  const activeJobs = jobs.filter((job) => job.active);

  // Search and filter jobs
  const filteredJobs = activeJobs.filter((job) => {
    const searchableText = [
      job.title,
      job.department,
      job.location,
      job.description,
      ...(job.skills || []),
    ]
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchableText.includes(
      search.trim().toLowerCase()
    );

    const matchesDepartment =
      department === "All" ||
      job.department === department;

    const matchesType =
      jobType === "All" || job.type === jobType;

    return (
      matchesSearch &&
      matchesDepartment &&
      matchesType
    );
  });

  // Reset all filters
  const resetFilters = () => {
    setSearch("");
    setDepartment("All");
    setJobType("All");
  };

  return (
    <section
      id="job-openings"
      className="scroll-mt-32 bg-white py-20 md:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section Header */}

        <div className="mx-auto mb-12 max-w-3xl text-center">

          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-secondary" />

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-secondary">
              03 — Career Opportunities
            </span>

            <span className="h-px w-8 bg-secondary" />
          </div>

          <h2 className="font-heading text-3xl font-extrabold text-primary sm:text-4xl lg:text-5xl">
            Find Your Next
            <span className="text-secondary">
              {" "}Opportunity.
            </span>
          </h2>

          <p className="mt-6 leading-8 text-body">
            Explore available career opportunities that
            match your skills, experience, and professional
            aspirations.
          </p>

        </div>

        {/* Search and Filters */}

        <div className="grid gap-4 rounded-2xl border border-slate-200 bg-surface p-5 lg:grid-cols-[2fr_1fr_1fr]">

          {/* Search Input */}

          <div className="relative">

            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
            />

            <input
              type="search"
              aria-label="Search job openings"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search job titles, skills..."
              className="w-full rounded-xl border border-slate-200 bg-white py-4 pl-12 pr-4 text-sm outline-none focus:ring-2 focus:ring-secondary"
            />

          </div>

          {/* Department Filter */}

          <select
            aria-label="Filter by department"
            value={department}
            onChange={(e) =>
              setDepartment(e.target.value)
            }
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm text-primary outline-none focus:ring-2 focus:ring-secondary"
          >
            <option value="All">
              All Departments
            </option>

            {jobDepartments.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          {/* Job Type Filter */}

          <select
            aria-label="Filter by employment type"
            value={jobType}
            onChange={(e) => setJobType(e.target.value)}
            className="w-full rounded-xl border border-slate-200 bg-white px-4 py-4 text-sm text-primary outline-none focus:ring-2 focus:ring-secondary"
          >
            <option value="All">
              All Job Types
            </option>

            {jobTypes.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

        </div>

        {/* Results Count */}

        <div className="my-7 flex items-center justify-between">

          <p
            aria-live="polite"
            className="text-sm text-body"
          >
            Showing {filteredJobs.length} of{" "}
            {activeJobs.length} opportunities
          </p>

          <button
            type="button"
            onClick={resetFilters}
            className="text-sm font-bold text-secondary hover:underline"
          >
            Clear Filters
          </button>

        </div>

        {/* Job Listings */}

        <div className="space-y-5">

          {filteredJobs.map((job) => {
            const isExpanded =
              expandedJob === job.id;

            return (
              <article
                key={job.id}
                className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-300 hover:border-secondary/30 hover:shadow-lg"
              >

                {/* Main Job Card */}

                <div className="flex flex-col justify-between gap-6 p-6 sm:p-7 lg:flex-row lg:items-center">

                  <div className="flex items-start gap-4">

                    {/* Job Icon */}

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary">
                      <BriefcaseBusiness size={27} />
                    </div>

                    {/* Job Information */}

                    <div>

                      <p className="text-xs font-semibold uppercase tracking-wider text-secondary">
                        {job.department}
                      </p>

                      <h3 className="mt-2 font-heading text-xl font-bold text-primary sm:text-2xl">
                        {job.title}
                      </h3>

                      <div className="mt-4 flex flex-wrap gap-4 text-xs text-body">

                        <span className="flex items-center gap-2">
                          <MapPin size={15} />
                          {job.location}
                        </span>

                        <span className="flex items-center gap-2">
                          <Clock size={15} />
                          {job.type}
                        </span>

                        <span className="flex items-center gap-2">
                          <Building2 size={15} />
                          {job.workMode}
                        </span>

                        <span className="flex items-center gap-2">
                          <BriefcaseBusiness size={15} />
                          {job.experience}
                        </span>

                      </div>

                      {/* Required Skills */}

                      <div className="mt-4 flex flex-wrap gap-2">

                        {(job.skills || []).map(
                          (skill) => (
                            <span
                              key={skill}
                              className="rounded-full bg-surface px-3 py-1.5 text-xs font-medium text-primary"
                            >
                              {skill}
                            </span>
                          )
                        )}

                      </div>

                    </div>
                  </div>

                  {/* Job Action Buttons */}

                  <div className="flex shrink-0 flex-wrap gap-3">

                    {/* View Details Button */}

                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      aria-controls={`job-details-${job.id}`}
                      onClick={() =>
                        setExpandedJob(
                          isExpanded ? null : job.id
                        )
                      }
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-primary transition-colors hover:border-secondary hover:text-secondary"
                    >
                      {isExpanded
                        ? "Hide Details"
                        : "View Details"}

                      <ChevronDown
                        size={17}
                        className={`transition-transform duration-300 ${
                          isExpanded ? "rotate-180" : ""
                        }`}
                      />

                    </button>

                    {/* Google Form Application Link */}

                    {job.applyLink ? (
                      <a
                        href={job.applyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-secondary"
                      >
                        Apply Now
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex cursor-not-allowed items-center gap-2 rounded-xl bg-slate-200 px-5 py-3 text-sm font-bold text-slate-500"
                      >
                        Applications Unavailable
                      </button>
                    )}

                  </div>

                </div>

                {/* Expanded Job Description */}

                <div
                  id={`job-details-${job.id}`}
                  hidden={!isExpanded}
                  className="border-t border-slate-200 bg-surface p-6 sm:p-8"
                >

                  <h4 className="mb-4 font-heading text-lg font-bold text-primary">
                    Job Description
                  </h4>

                  <p className="text-sm leading-7 text-body">
                    {job.description}
                  </p>

                  <div className="mt-7 grid gap-8 md:grid-cols-2">

                    {/* Responsibilities */}

                    <div>
                      <h4 className="font-heading text-lg font-bold text-primary">
                        Key Responsibilities
                      </h4>

                      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-body">

                        {(job.responsibilities || []).map(
                          (item) => (
                            <li key={item}>
                              {item}
                            </li>
                          )
                        )}

                      </ul>
                    </div>

                    {/* Requirements */}

                    <div>
                      <h4 className="font-heading text-lg font-bold text-primary">
                        Required Qualifications
                      </h4>

                      <ul className="mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-body">

                        {(job.requirements || []).map(
                          (item) => (
                            <li key={item}>
                              {item}
                            </li>
                          )
                        )}

                      </ul>
                    </div>

                  </div>

                  {/* Bottom Apply Button */}

                  {job.applyLink && (
                    <div className="mt-8 border-t border-slate-200 pt-6">

                      <a
                        href={job.applyLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-secondary"
                      >
                        Apply for This Position
                        <ArrowUpRight size={18} />
                      </a>

                      <p className="mt-3 text-xs text-body">
                        You will be redirected to our
                        external application form.
                      </p>

                    </div>
                  )}

                </div>

              </article>
            );
          })}

        </div>

        {/* No Jobs Available */}

        {filteredJobs.length === 0 && (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-surface px-6 py-16 text-center">

            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-3xl bg-secondary/10 text-secondary">

              {activeJobs.length === 0 ? (
                <BriefcaseBusiness size={36} />
              ) : (
                <SearchX size={36} />
              )}

            </div>

            <h3 className="font-heading text-2xl font-bold text-primary">

              {activeJobs.length === 0
                ? "Your Next Opportunity Awaits."
                : "No Matching Opportunities"}

            </h3>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-body">

              {activeJobs.length === 0
                ? "There are currently no open positions. Please check back regularly for future career opportunities at TekRise."
                : "We couldn't find any opportunities matching your search. Try changing your keywords or filters."}

            </p>

            {activeJobs.length > 0 && (
              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 rounded-xl bg-primary px-6 py-4 text-sm font-bold text-white transition-colors hover:bg-secondary"
              >
                Reset Filters
              </button>
            )}

          </div>
        )}

      </div>
    </section>
  );
};

export default JobOpenings;