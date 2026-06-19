import RoleGuard from "@/components/auth/RoleGuard";

export default function ContributorDashboard() {
    return (
        <RoleGuard allowedRoles={["Admin","Contributor"]}>
            <main>
                <h1>Contributor dashboard</h1>
            </main>
        </RoleGuard>
    );
}