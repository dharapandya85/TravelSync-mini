import {ROLES} from "./roles";

export const permissions = {
    manageUsers: [ROLES.ADMIN],
    createTrips: [ROLES.ADMIN, ROLES.CONTRIBUTOR],
    editTrips: [ROLES.ADMIN, ROLES.CONTRIBUTOR],
    bookTrips: [ROLES.ADMIN, ROLES.CONTRIBUTOR, ROLES.TRAVELER],
};
export function hasPermission(role: string, allowedRoles: string[]): boolean {
    return allowedRoles.includes(role);
}