import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { useSearch } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { Mic } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { SiInstagram, SiLinkedin, SiTiktok, SiYoutube } from "react-icons/si";
import type { NurseCreator } from "../backend.d.ts";
import { CreatorCard } from "../components/CreatorCard";
import { useGetCreators, useSeedIfEmpty } from "../hooks/useQueries";

type SearchParams = { platform?: string };

const PLATFORM_FILTERS = [
  { name: "All", icon: null },
  { name: "TikTok", icon: SiTiktok },
  { name: "YouTube", icon: SiYoutube },
  { name: "Instagram", icon: SiInstagram },
  { name: "Podcast", icon: Mic },
  { name: "LinkedIn", icon: SiLinkedin },
];

export function DirectoryPage() {
  const search = useSearch({ strict: false }) as SearchParams;
  const [query, setQuery] = useState("");
  const [activePlatform, setActivePlatform] = useState<string>(
    search.platform ?? "All",
  );
  const [specialty, setSpecialty] = useState<string>("all");

  const { data: creators, isLoading } = useGetCreators();
  const seed = useSeedIfEmpty();

  // Seed if empty
  const seedMutate = seed.mutate;
  useEffect(() => {
    if (!isLoading && creators !== undefined) {
      seedMutate();
    }
  }, [isLoading, creators, seedMutate]);

  // Sync platform filter from URL param
  useEffect(() => {
    if (search.platform) {
      setActivePlatform(search.platform);
    }
  }, [search.platform]);

  const specialties = useMemo(() => {
    if (!creators) return [];
    const s = new Set(creators.map((c: NurseCreator) => c.specialty));
    return Array.from(s).sort();
  }, [creators]);

  const filtered = useMemo(() => {
    if (!creators) return [];
    return creators.filter((c: NurseCreator) => {
      const matchesQuery =
        query === "" ||
        c.name.toLowerCase().includes(query.toLowerCase()) ||
        c.specialty.toLowerCase().includes(query.toLowerCase()) ||
        c.credentials.toLowerCase().includes(query.toLowerCase()) ||
        c.bio.toLowerCase().includes(query.toLowerCase());

      const matchesPlatform =
        activePlatform === "All" ||
        c.platforms.some((p) => p.name === activePlatform);

      const matchesSpecialty = specialty === "all" || c.specialty === specialty;

      return matchesQuery && matchesPlatform && matchesSpecialty;
    });
  }, [creators, query, activePlatform, specialty]);

  const clearFilters = () => {
    setQuery("");
    setActivePlatform("All");
    setSpecialty("all");
  };

  const hasActiveFilters =
    query !== "" || activePlatform !== "All" || specialty !== "all";

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-teal text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              Nurse Creator Directory
            </h1>
            <p className="mt-2 text-white/80 text-base">
              Find nurse voices across every platform
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Filters */}
        <div className="bg-white rounded-2xl border border-border p-5 mb-8 space-y-4 shadow-xs">
          {/* Search */}
          <div className="relative">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              data-ocid="directory.search_input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name, specialty, credentials..."
              className="pl-9 rounded-xl border-border focus-visible:ring-teal"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Platform chips */}
          <fieldset
            className="flex flex-wrap gap-2 border-0 p-0 m-0"
            aria-label="Platform filter"
          >
            {PLATFORM_FILTERS.map((p) => {
              const isActive = activePlatform === p.name;
              return (
                <button
                  key={p.name}
                  type="button"
                  data-ocid="directory.platform_filter.tab"
                  onClick={() => setActivePlatform(p.name)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-sm font-semibold border transition-all ${
                    isActive
                      ? "bg-teal text-white border-teal shadow-sm"
                      : "bg-white text-foreground/70 border-border hover:border-teal/40 hover:text-teal"
                  }`}
                >
                  {p.icon && <p.icon size={13} />}
                  {p.name}
                </button>
              );
            })}
          </fieldset>

          {/* Specialty + clear row */}
          <div className="flex flex-wrap items-center gap-3">
            <Select value={specialty} onValueChange={setSpecialty}>
              <SelectTrigger
                data-ocid="directory.specialty_filter.select"
                className="w-56 rounded-xl border-border focus:ring-teal"
              >
                <SelectValue placeholder="All Specialties" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Specialties</SelectItem>
                {specialties.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm text-muted-foreground hover:text-teal flex items-center gap-1 font-medium transition-colors"
              >
                <X size={13} />
                Clear filters
              </button>
            )}

            {!isLoading && (
              <span className="text-sm text-muted-foreground ml-auto">
                {filtered.length} creator{filtered.length !== 1 ? "s" : ""}{" "}
                found
              </span>
            )}
          </div>
        </div>

        {/* Grid */}
        {isLoading || seed.isPending ? (
          <div
            data-ocid="directory.loading_state"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {["s1", "s2", "s3", "s4", "s5", "s6"].map((sk) => (
              <div
                key={sk}
                className="bg-white rounded-2xl border border-border p-5 space-y-4"
              >
                <div className="flex gap-3">
                  <Skeleton className="w-16 h-16 rounded-xl" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
                <Skeleton className="h-3 w-full" />
                <Skeleton className="h-3 w-5/6" />
                <div className="flex gap-2">
                  <Skeleton className="h-6 w-20 rounded-full" />
                  <Skeleton className="h-6 w-16 rounded-full" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <motion.div
            data-ocid="directory.empty_state"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-teal/10 flex items-center justify-center mb-4">
              <Search size={28} className="text-teal" />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              No creators found
            </h3>
            <p className="text-muted-foreground text-sm max-w-sm">
              Try adjusting your search or filters, or be the first to list in
              this category!
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 text-sm font-semibold text-teal hover:underline"
            >
              Clear all filters
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((creator: NurseCreator, i: number) => (
              <CreatorCard
                key={creator.id.toString()}
                creator={creator}
                index={i + 1}
              />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
