import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Platform } from "../backend.d.ts";
import { useActor } from "./useActor";

export function useGetCreators() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["creators"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getCreators();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCountCreators() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["creators", "count"],
    queryFn: async () => {
      if (!actor) return 0n;
      return actor.countCreators();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSeedIfEmpty() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      const count = await actor.countCreators();
      if (count === 0n) {
        const seedCreators: Array<{
          name: string;
          credentials: string;
          specialty: string;
          bio: string;
          photoUrl: string;
          platforms: Array<Platform>;
          openToCollaborations: boolean;
        }> = [
          {
            name: "Jasmine Carter, BSN RN",
            credentials: "BSN, RN, CCRN",
            specialty: "ICU / Critical Care",
            bio: "ICU nurse turned content creator helping nurses navigate burnout and find joy in bedside nursing. 5 years in the CVICU.",
            photoUrl: "/assets/generated/nurse-creator-1.dim_400x400.jpg",
            platforms: [
              {
                name: "TikTok",
                url: "https://tiktok.com",
                followerCount: 142000n,
              },
              {
                name: "Instagram",
                url: "https://instagram.com",
                followerCount: 89000n,
              },
            ],
            openToCollaborations: true,
          },
          {
            name: "Sofia Reyes, RN",
            credentials: "RN, CPN",
            specialty: "Pediatrics",
            bio: "Peds nurse and mom of three. I create content about pediatric nursing, family wellness, and making hospitals less scary for kids.",
            photoUrl: "/assets/generated/nurse-creator-2.dim_400x400.jpg",
            platforms: [
              {
                name: "YouTube",
                url: "https://youtube.com",
                followerCount: 58000n,
              },
              {
                name: "Instagram",
                url: "https://instagram.com",
                followerCount: 34000n,
              },
            ],
            openToCollaborations: true,
          },
          {
            name: "Kevin Nguyen, MSN RN",
            credentials: "MSN, RN, TCRN",
            specialty: "Emergency / Trauma",
            bio: "ER nurse educator and content creator. I break down emergency nursing, trauma cases, and how to stay calm under pressure.",
            photoUrl: "/assets/generated/nurse-creator-3.dim_400x400.jpg",
            platforms: [
              {
                name: "TikTok",
                url: "https://tiktok.com",
                followerCount: 203000n,
              },
              {
                name: "YouTube",
                url: "https://youtube.com",
                followerCount: 44000n,
              },
              {
                name: "LinkedIn",
                url: "https://linkedin.com",
                followerCount: 18000n,
              },
            ],
            openToCollaborations: false,
          },
          {
            name: "Dr. Linda Marsh, DNP RN",
            credentials: "DNP, RN, OCN",
            specialty: "Oncology",
            bio: "Oncology nurse practitioner and podcast host. I talk about cancer nursing, patient advocacy, and finding meaning in difficult work.",
            photoUrl: "/assets/generated/nurse-creator-4.dim_400x400.jpg",
            platforms: [
              {
                name: "Podcast",
                url: "https://spotify.com",
                followerCount: 27000n,
              },
              {
                name: "LinkedIn",
                url: "https://linkedin.com",
                followerCount: 52000n,
              },
            ],
            openToCollaborations: true,
          },
          {
            name: "Marcus Williams, RN",
            credentials: "RN, PMHN-BC",
            specialty: "Mental Health / Psychiatry",
            bio: "Psych nurse on a mission to destigmatize mental health. I create honest content about psychiatric nursing and mental wellness for healthcare workers.",
            photoUrl: "/assets/generated/nurse-creator-5.dim_400x400.jpg",
            platforms: [
              {
                name: "Instagram",
                url: "https://instagram.com",
                followerCount: 76000n,
              },
              {
                name: "TikTok",
                url: "https://tiktok.com",
                followerCount: 118000n,
              },
            ],
            openToCollaborations: true,
          },
          {
            name: "Priya Shah, BSN RN",
            credentials: "BSN, RN",
            specialty: "Travel Nursing",
            bio: "Travel nurse and lifestyle creator. I document my adventures across 12 states, share housing tips, and help new nurses break into travel nursing.",
            photoUrl: "/assets/generated/nurse-creator-6.dim_400x400.jpg",
            platforms: [
              {
                name: "YouTube",
                url: "https://youtube.com",
                followerCount: 91000n,
              },
              {
                name: "Instagram",
                url: "https://instagram.com",
                followerCount: 63000n,
              },
              {
                name: "TikTok",
                url: "https://tiktok.com",
                followerCount: 157000n,
              },
            ],
            openToCollaborations: false,
          },
        ];

        for (const c of seedCreators) {
          await actor.addCreator(
            c.name,
            c.credentials,
            c.specialty,
            c.bio,
            c.photoUrl,
            c.platforms,
            c.openToCollaborations,
          );
        }
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["creators"] });
    },
    onError: (err) => {
      console.error("Seed error:", err);
    },
  });
}

export function useAddCreator() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (params: {
      name: string;
      credentials: string;
      specialty: string;
      bio: string;
      photoUrl: string;
      platforms: Array<Platform>;
      openToCollaborations: boolean;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addCreator(
        params.name,
        params.credentials,
        params.specialty,
        params.bio,
        params.photoUrl,
        params.platforms,
        params.openToCollaborations,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["creators"] });
    },
  });
}
