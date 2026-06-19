import RoleGuard from "@/components/auth/RoleGuard";

export default function AdminDashboard() {
    return (
        <RoleGuard allowedRoles={["Admin"]}>
            <main>
                <h1>Admin Dashboard</h1>
            </main>
        </RoleGuard>
    );
}