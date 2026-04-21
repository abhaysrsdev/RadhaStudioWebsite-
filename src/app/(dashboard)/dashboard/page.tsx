import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function DashboardRootPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/login");
  }

  // Handle role-based entry point at the /dashboard root
  if ((session.user as any).role === "admin") {
    redirect("/admin");
  } else {
    redirect("/dashboard/client");
  }
}
