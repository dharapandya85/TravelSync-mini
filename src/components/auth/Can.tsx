"use client";

import React from "react";

interface Props {
    role: string;
    roles: string[];
    children: React.ReactNode;
}
export default function Can({role, roles, children}: Props){
    if(!roles.includes(role)) return null;
    return <>{children}</>
}