import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Link, useNavigate } from "@tanstack/react-router";
import { AlertCircle, CheckCircle2, Loader2, Plus, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Platform } from "../backend.d.ts";
import { useAddCreator } from "../hooks/useQueries";

interface PlatformEntry {
  id: string;
  name: string;
  url: string;
  followerCount: string;
}

const PLATFORM_OPTIONS = [
  "TikTok",
  "YouTube",
  "Instagram",
  "Podcast",
  "LinkedIn",
];

export function ListProfilePage() {
  const navigate = useNavigate();
  const addCreator = useAddCreator();

  const [name, setName] = useState("");
  const [credentials, setCredentials] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [bio, setBio] = useState("");
  const [photoUrl, setPhotoUrl] = useState("");
  const [openToCollaborations, setOpenToCollaborations] = useState(true);
  const [nextId, setNextId] = useState(2);
  const [platforms, setPlatforms] = useState<PlatformEntry[]>([
    { id: "p1", name: "TikTok", url: "", followerCount: "" },
  ]);
  const [submitted, setSubmitted] = useState(false);

  const addPlatform = () => {
    const id = `p${nextId}`;
    setNextId((n) => n + 1);
    setPlatforms((prev) => [
      ...prev,
      { id, name: "Instagram", url: "", followerCount: "" },
    ]);
  };

  const removePlatform = (idx: number) => {
    setPlatforms((prev) => prev.filter((_, i) => i !== idx));
  };

  const updatePlatform = (
    idx: number,
    field: keyof PlatformEntry,
    value: string,
  ) => {
    setPlatforms((prev) =>
      prev.map((p, i) => (i === idx ? { ...p, [field]: value } : p)),
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const backendPlatforms: Platform[] = platforms
      .filter((p) => p.url.trim())
      .map((p) => ({
        name: p.name,
        url: p.url.trim(),
        followerCount: BigInt(
          Number.parseInt(p.followerCount.replace(/[^0-9]/g, "")) || 0,
        ),
      }));

    try {
      await addCreator.mutateAsync({
        name: name.trim(),
        credentials: credentials.trim(),
        specialty: specialty.trim(),
        bio: bio.trim(),
        photoUrl: photoUrl.trim(),
        platforms: backendPlatforms,
        openToCollaborations,
      });
      setSubmitted(true);
      setTimeout(() => {
        navigate({ to: "/directory", search: {} });
      }, 2000);
    } catch {
      // error shown via addCreator.isError
    }
  };

  if (submitted) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center px-4">
        <motion.div
          data-ocid="profile.success_state"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl border border-border p-10 text-center max-w-md shadow-lg"
        >
          <div className="w-16 h-16 rounded-full bg-teal/10 flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={36} className="text-teal" />
          </div>
          <h2 className="text-2xl font-extrabold text-foreground mb-2">
            You're live! 🎉
          </h2>
          <p className="text-muted-foreground mb-6">
            Your profile is live! Welcome to the directory. Redirecting you
            now...
          </p>
          <Button
            asChild
            className="bg-teal hover:bg-teal-dark text-white rounded-full px-8 font-semibold"
          >
            <Link to="/directory" search={{}}>
              View Directory →
            </Link>
          </Button>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-teal text-white py-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <h1 className="text-3xl sm:text-4xl font-extrabold">
              List Your Profile
            </h1>
            <p className="mt-2 text-white/80 text-base">
              Join the directory — it's completely free
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Personal info card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="bg-white rounded-2xl border border-border p-6 sm:p-8 space-y-6 shadow-xs"
          >
            <h2 className="text-lg font-bold text-foreground">Your Info</h2>

            {/* Name */}
            <div className="space-y-2">
              <Label
                htmlFor="name"
                className="text-sm font-semibold text-foreground"
              >
                Full Name <span className="text-destructive">*</span>
              </Label>
              <Input
                id="name"
                data-ocid="profile.name.input"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Jasmine Carter, BSN RN"
                className="rounded-xl border-border focus-visible:ring-teal"
              />
            </div>

            {/* Credentials */}
            <div className="space-y-2">
              <Label
                htmlFor="credentials"
                className="text-sm font-semibold text-foreground"
              >
                Credentials <span className="text-destructive">*</span>
              </Label>
              <Input
                id="credentials"
                data-ocid="profile.credentials.input"
                required
                value={credentials}
                onChange={(e) => setCredentials(e.target.value)}
                placeholder="e.g. BSN, RN, CCRN"
                className="rounded-xl border-border focus-visible:ring-teal"
              />
            </div>

            {/* Specialty */}
            <div className="space-y-2">
              <Label
                htmlFor="specialty"
                className="text-sm font-semibold text-foreground"
              >
                Specialty <span className="text-destructive">*</span>
              </Label>
              <Input
                id="specialty"
                data-ocid="profile.specialty.input"
                required
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                placeholder="e.g. ICU, Pediatrics, ER"
                className="rounded-xl border-border focus-visible:ring-teal"
              />
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label
                htmlFor="bio"
                className="text-sm font-semibold text-foreground"
              >
                Bio <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="bio"
                data-ocid="profile.bio.textarea"
                required
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Tell us about your nursing background and the content you create..."
                rows={4}
                className="rounded-xl border-border focus-visible:ring-teal resize-none"
              />
              <p className="text-xs text-muted-foreground">
                {bio.length}/500 characters
              </p>
            </div>

            {/* Photo URL */}
            <div className="space-y-2">
              <Label
                htmlFor="photo"
                className="text-sm font-semibold text-foreground"
              >
                Profile Photo URL
              </Label>
              <Input
                id="photo"
                data-ocid="profile.photo.input"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="https://..."
                type="url"
                className="rounded-xl border-border focus-visible:ring-teal"
              />
              <p className="text-xs text-muted-foreground">
                Link to a public photo (headshot recommended)
              </p>
            </div>

            {/* Open to collaborations */}
            <div className="flex items-center justify-between rounded-xl bg-teal/5 border border-teal/20 p-4">
              <div>
                <Label
                  htmlFor="collab"
                  className="text-sm font-semibold text-foreground"
                >
                  Open to Collaborations
                </Label>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Show brands and media you're available for partnerships
                </p>
              </div>
              <Switch
                id="collab"
                data-ocid="profile.collaborations.toggle"
                checked={openToCollaborations}
                onCheckedChange={setOpenToCollaborations}
                className="data-[state=checked]:bg-teal"
              />
            </div>
          </motion.div>

          {/* Platforms card */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
            className="bg-white rounded-2xl border border-border p-6 sm:p-8 space-y-5 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-foreground">
                Your Platforms
              </h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                data-ocid="profile.add_platform.button"
                onClick={addPlatform}
                className="rounded-full border-teal/30 text-teal hover:bg-teal/5 font-semibold gap-1"
              >
                <Plus size={14} /> Add Platform
              </Button>
            </div>

            <AnimatePresence>
              {platforms.map((p, idx) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="grid grid-cols-1 sm:grid-cols-[160px_1fr_120px_auto] gap-3 items-start"
                >
                  <Select
                    value={p.name}
                    onValueChange={(v) => updatePlatform(idx, "name", v)}
                  >
                    <SelectTrigger className="rounded-xl border-border focus:ring-teal">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {PLATFORM_OPTIONS.map((opt) => (
                        <SelectItem key={opt} value={opt}>
                          {opt}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Input
                    value={p.url}
                    onChange={(e) => updatePlatform(idx, "url", e.target.value)}
                    placeholder="Profile URL"
                    type="url"
                    className="rounded-xl border-border focus-visible:ring-teal"
                  />

                  <Input
                    value={p.followerCount}
                    onChange={(e) =>
                      updatePlatform(idx, "followerCount", e.target.value)
                    }
                    placeholder="Followers"
                    className="rounded-xl border-border focus-visible:ring-teal"
                  />

                  <button
                    type="button"
                    data-ocid={`profile.platform.delete_button.${idx + 1}`}
                    onClick={() => removePlatform(idx)}
                    disabled={platforms.length === 1}
                    className="p-2 rounded-lg text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors disabled:opacity-30 disabled:cursor-not-allowed mt-1"
                    aria-label="Remove platform"
                  >
                    <Trash2 size={16} />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Error state */}
          <AnimatePresence>
            {addCreator.isError && (
              <motion.div
                data-ocid="profile.error_state"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-3 p-4 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive"
              >
                <AlertCircle size={18} className="shrink-0" />
                <p className="text-sm font-medium">
                  Something went wrong submitting your profile. Please try
                  again.
                </p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Button
              type="submit"
              size="lg"
              data-ocid="profile.submit_button"
              disabled={addCreator.isPending}
              className="w-full bg-teal hover:bg-teal-dark text-white font-bold rounded-full shadow-lg shadow-teal/30 text-base transition-all"
            >
              {addCreator.isPending ? (
                <>
                  <Loader2
                    size={18}
                    className="mr-2 animate-spin"
                    data-ocid="profile.loading_state"
                  />
                  Submitting...
                </>
              ) : (
                "Submit My Profile ✦"
              )}
            </Button>
            <p className="text-center text-xs text-muted-foreground mt-3">
              By submitting, your profile will be visible in the directory
              immediately.
            </p>
          </motion.div>
        </form>
      </div>
    </main>
  );
}
