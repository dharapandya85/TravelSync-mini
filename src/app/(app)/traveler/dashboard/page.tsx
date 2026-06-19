import RoleGuard from "@/components/auth/RoleGuard";

export default function TravelerDashboard() {
    return (
        <RoleGuard allowedRoles={["Admin","Contributor","Traveler"]}>
            <main>
                <h1>Traveler dashboard</h1>
            </main>
        </RoleGuard>
    );
}