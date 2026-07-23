import { getCurrentUser } from "@/lib/user";
import { redirect } from "next/navigation";


export default async function DashboardPage() {
  const user = await getCurrentUser();

  if(!user){
    redirect('/')
  }

  return (
    <main className="mx-auto max-w-5xl p-8">
      <h1 className="text-3xl font-bold">
        Welcome, {user.name}
      </h1>

      <p className="mt-2 text-gray-500">
        You are successfully authenticated.
      </p>
    </main>
  );
}