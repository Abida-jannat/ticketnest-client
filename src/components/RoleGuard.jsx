"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import Spinner from "@/components/Spinner";

// role = "user" | "vendor" | "admin"  → only that role may see the children
// role omitted → any logged-in user. Never redirects while the session is still loading,
// so a page reload on a private route keeps the user where they are.
export default function RoleGuard({ role, children }) {
  const { data: session, isPending } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const userRole = session?.user?.role || "user";

  useEffect(() => {
    if (isPending) return;
    if (!session?.user) {
      router.replace(`/auth/login?redirect=${encodeURIComponent(pathname)}`);
    } else if (role && userRole !== role) {
      router.replace(`/dashboard/${userRole}`);
    }
  }, [isPending, session, role, userRole, router, pathname]);

  if (isPending || !session?.user || (role && userRole !== role)) {
    return <Spinner label="Checking access..." />;
  }
  return children;
}
