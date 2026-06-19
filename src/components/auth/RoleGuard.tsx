"use client";
import {useEffect} from "react";
import {useAuth} from "@/context/AuthContext";
import {redirect} from "next/navigation";

interface Props {
    allowedRoles: string[];
    children: React.ReactNode;
}
export default function RoleGuard({allowedRoles, children}: Props){
    const { user } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if(!user) {
            router.replace("/login");
        } else if(!allowedRoles.includes(user.role)) {
            router.replace("/dashboard");
        }
    }, [user, allowedRoles, router]);

    if(!user || !allowedRoles.includes(user.role)) return null;

    return <>{children}</>;
}