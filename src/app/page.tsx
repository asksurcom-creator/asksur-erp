import Sidebar from "./components/Sidebar";
import StatCard from "./components/StatCard";
import CustomerTable from "./components/CustomerTable";
import TaskCenter from "./components/TaskCenter";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 p-8">
          <header>
            <p className="text-sm text-slate-400">
              Operations Management
            </p>

            <h1 className="mt-1 text-3xl font-bold">
              Operations Dashboard
            </h1>

            <p className="mt-2 text-slate-400">
              Track onboarding, tasks, ownership, and delays in one place.
            </p>
          </header>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="New Customers" value={12} />
            <StatCard title="Pending Onboarding" value={5} />
            <StatCard title="Open Tasks" value={18} />
            <StatCard title="Overdue Tasks" value={3} />
          </div>

          <div className="mt-8">
            <CustomerTable />
          </div>

          <div className="mt-8">
            <TaskCenter />
          </div>
        </section>
      </div>
    </main>
  );
}