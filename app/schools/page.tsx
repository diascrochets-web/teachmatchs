import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { InfoPageShell } from "@/components/info-page-shell";
import { createClient } from "@/lib/supabase/server";
import { isSupabaseConfigured } from "@/lib/supabase/env";

export const metadata = pageMetadata("Schools hiring teachers in Nigeria", "Explore verified school profiles, locations, reviews, and open teaching jobs across Nigeria.", "/schools");

type School = {
  id: string;
  school_name: string;
  school_type: string;
  state: string;
  lga: string | null;
  city: string;
  description: string | null;
};

function firstParam(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] ?? "" : value ?? "";
}

function schoolTypeLabel(type: string) {
  if (type === "both") return "Primary and secondary";
  return `${type.charAt(0).toUpperCase()}${type.slice(1)} school`;
}

export default async function SchoolsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const query = firstParam((await searchParams).q).trim();
  let schools: School[] = [];
  let unavailable = !isSupabaseConfigured();

  if (!unavailable) {
    const supabase = await createClient();
    const { data, error } = await supabase
      .from("school_profiles")
      .select("id, school_name, school_type, state, lga, city, description")
      .eq("verification_status", "approved")
      .order("school_name", { ascending: true })
      .limit(1000);
    unavailable = Boolean(error);
    schools = (data ?? []) as School[];
  }

  const normalized = query.toLocaleLowerCase("en-NG");
  const visibleSchools = schools.filter((school) =>
    `${school.school_name} ${school.city} ${school.lga ?? ""} ${school.state} ${school.school_type}`
      .toLocaleLowerCase("en-NG")
      .includes(normalized),
  );

  return (
    <InfoPageShell
      title="Explore verified schools"
      description="Learn about schools hiring teachers across Nigeria. Browse only profiles approved by TeachMatchs."
    >
      <form className="school-directory-search" action="/schools" method="get">
        <label htmlFor="school-search">Search by school, town, LGA, or state</label>
        <div>
          <input id="school-search" name="q" defaultValue={query} placeholder="For example, Ikeja or Kaduna" />
          <button className="button button-primary" type="submit">Search schools</button>
        </div>
      </form>

      <section className="school-directory-results" aria-label="Verified school results">
        <div className="school-directory-heading">
          <h2>{query ? "Matching schools" : "Schools on TeachMatchs"}</h2>
          {!unavailable && <p>{visibleSchools.length} {visibleSchools.length === 1 ? "school" : "schools"}</p>}
        </div>
        {unavailable ? (
          <p className="info-page-notice">School profiles are temporarily unavailable. Please try again shortly.</p>
        ) : visibleSchools.length ? (
          <div className="school-directory-grid">
            {visibleSchools.map((school) => (
              <article className="school-directory-card" key={school.id}>
                <p className="school-verified-badge"><span aria-hidden="true">✓</span> Verified school</p>
                <h3><Link href={`/schools/${school.id}`}>{school.school_name}</Link></h3>
                <p className="school-directory-location">{[school.city, school.lga, school.state].filter(Boolean).join(", ")}</p>
                <p className="school-directory-type">{schoolTypeLabel(school.school_type)}</p>
                {school.description && <p className="school-directory-description">{school.description}</p>}
                <Link className="school-card-link" href={`/schools/${school.id}`}>View school <span aria-hidden="true">→</span></Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="school-directory-empty">
            <h3>{query ? "No schools found for that search" : "No verified school profiles yet"}</h3>
            <p>{query ? "Try another school name or Nigerian location." : "Approved school profiles will appear here as schools join TeachMatchs."}</p>
            {query && <Link href="/schools">Browse all schools</Link>}
          </div>
        )}
      </section>
    </InfoPageShell>
  );
}
