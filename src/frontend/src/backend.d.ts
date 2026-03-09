import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface NurseCreator {
    id: bigint;
    bio: string;
    openToCollaborations: boolean;
    name: string;
    submittedAt: bigint;
    photoUrl: string;
    specialty: string;
    credentials: string;
    platforms: Array<Platform>;
}
export interface Platform {
    url: string;
    name: string;
    followerCount: bigint;
}
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addCreator(name: string, credentials: string, specialty: string, bio: string, photoUrl: string, platforms: Array<Platform>, openToCollaborations: boolean): Promise<bigint>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    clearAllCreators(): Promise<void>;
    countCreators(): Promise<bigint>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getCreators(): Promise<Array<NurseCreator>>;
    getCreatorsByPlatform(platform: string): Promise<Array<NurseCreator>>;
    getCreatorsBySpecialty(filter: string): Promise<Array<NurseCreator>>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    seedData(): Promise<void>;
}
