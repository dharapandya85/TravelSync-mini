export const ROLES ={
    ADMIN: "Admin",
    CONTRIBUTOR: "Contributor",
    TRAVELER: "Traveler",
} as const;

export type Role = (typeof ROLES)[keyof typeof ROLES];