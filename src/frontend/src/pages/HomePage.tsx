import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useNavigate } from "@tanstack/react-router";
import { ArrowRight, Mic } from "lucide-react";
import { motion } from "motion/react";
import { useEffect } from "react";
import { SiInstagram, SiLinkedin, SiTiktok, SiYoutube } from "react-icons/si";
import { CreatorCard } from "../components/CreatorCard";
import { useGetCreators, useSeedIfEmpty } from "../hooks/useQueries";

const PLATFORMS = [
  {
    name: "TikTok",
    icon: SiTiktok,
    color: "bg-[oklch(0.18_0.01_250)] text-white",
    ocid: "platform.tiktok.button",
  },
  {
    name: "YouTube",
    icon: SiYoutube,
    color: "bg-[oklch(0.5_0.22_25)] text-white",
    ocid: "platform.youtube.button",
  },
  {
    name: "Instagram",
    icon: SiInstagram,
    color: "platform-instagram text-white",
    ocid: "platform.instagram.button",
  },
  {
    name: "Podcast",
    icon: Mic,
    color: "bg-[oklch(0.55_0.18_295)] text-white",
    ocid: "platform.podcast.button",
  },
  {
    name: "LinkedIn",
    icon: SiLinkedin,
    color: "bg-[oklch(0.45_0.12_240)] text-white",
    ocid: "platform.linkedin.button",
  },
];

const STAGGER = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07 },
  },
};

const ITEM = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export function HomePage() {
  const navigate = useNavigate();
  const { data: creators, isLoading } = useGetCreators();
  const seed = useSeedIfEmpty();

  const seedMutate = seed.mutate;
  useEffect(() => {
    if (!isLoading && creators !== undefined) {
      seedMutate();
    }
  }, [isLoading, creators, seedMutate]);

  const featuredCreators = creators?.slice(0, 6) ?? [];

  return (
    <main>
      {/* ── Hero ── */}
      <section className="hero-gradient overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <motion.div
            variants={STAGGER}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.div variants={ITEM}>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal bg-teal/10 px-3 py-1.5 rounded-full mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-teal animate-pulse" />
                The Nurse Creator Directory
              </span>
            </motion.div>

            <motion.h1
              variants={ITEM}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-foreground leading-[1.1] tracking-tight"
            >
              Nurses are the{" "}
              <span className="text-teal relative">
                most trusted
                <svg
                  className="absolute -bottom-1 left-0 w-full"
                  height="6"
                  viewBox="0 0 300 6"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0 5 Q75 1 150 4 Q225 7 300 3"
                    stroke="oklch(0.596 0.145 176.8)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </span>{" "}
              voices in healthcare.
            </motion.h1>

            <motion.p
              variants={ITEM}
              className="mt-5 text-xl font-medium text-foreground/70 leading-relaxed"
            >
              It's time the world heard them.
            </motion.p>

            <motion.p
              variants={ITEM}
              className="mt-3 text-base text-foreground/60 max-w-xl leading-relaxed"
            >
              Discover nurse content creators, collaborate with healthcare
              voices, and amplify the stories that matter most.
            </motion.p>

            <motion.div
              variants={ITEM}
              className="mt-8 flex flex-col sm:flex-row gap-3"
            >
              <Button
                asChild
                size="lg"
                data-ocid="hero.primary_button"
                className="bg-teal hover:bg-teal-dark text-white font-bold rounded-full px-8 text-base shadow-lg shadow-teal/30 hover:shadow-teal/40 transition-all"
              >
                <Link to="/list">List Your Profile — It's Free ✦</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full px-8 text-base border-teal/30 text-teal hover:bg-teal/5 font-semibold"
              >
                <Link to="/directory" search={{}}>
                  Browse Creators <ArrowRight size={16} className="ml-1" />
                </Link>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Browse by Platform ── */}
      <section className="bg-white py-16 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-center text-foreground mb-2">
              Browse by Platform
            </h2>
            <p className="text-center text-muted-foreground text-sm mb-10">
              Find nurse creators on your favorite platform
            </p>
          </motion.div>

          <motion.div
            variants={STAGGER}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="flex flex-wrap justify-center gap-4"
          >
            {PLATFORMS.map((p) => (
              <motion.button
                key={p.name}
                type="button"
                variants={ITEM}
                data-ocid={p.ocid}
                onClick={() =>
                  navigate({ to: "/directory", search: { platform: p.name } })
                }
                className={`flex flex-col items-center gap-3 px-6 py-5 rounded-2xl ${p.color} transition-all hover:scale-105 hover:shadow-lg group min-w-[96px]`}
              >
                <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/20 group-hover:bg-white/30 transition-colors">
                  <p.icon size={24} />
                </div>
                <span className="text-sm font-bold">{p.name}</span>
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ── Featured Creators ── */}
      <section className="bg-muted/40 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-10 gap-4"
          >
            <div>
              <h2 className="text-2xl font-bold text-foreground">
                Meet Our Creators
              </h2>
              <p className="text-muted-foreground text-sm mt-1">
                Nurse voices making a difference online
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              size="sm"
              data-ocid="homepage.see_all.button"
              className="rounded-full border-teal/30 text-teal hover:bg-teal/5 font-semibold shrink-0"
            >
              <Link to="/directory" search={{}}>
                See All Creators <ArrowRight size={14} className="ml-1" />
              </Link>
            </Button>
          </motion.div>

          {isLoading || seed.isPending ? (
            <div
              data-ocid="creators.loading_state"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {["h1", "h2", "h3", "h4", "h5", "h6"].map((sk) => (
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
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredCreators.map((creator, i) => (
                <CreatorCard
                  key={creator.id.toString()}
                  creator={creator}
                  index={i + 1}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="bg-teal py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto px-4 sm:px-6 text-center"
        >
          <h2 className="text-3xl font-extrabold text-white mb-3">
            Are you a nurse creator?
          </h2>
          <p className="text-white/80 text-base mb-8">
            Join hundreds of nurse influencers in our free directory. No cost,
            no catch — just visibility.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-white text-teal hover:bg-white/90 font-bold rounded-full px-10 shadow-xl hover:shadow-2xl transition-all"
          >
            <Link to="/list">List Your Profile — It's Free</Link>
          </Button>
        </motion.div>
      </section>
    </main>
  );
}
