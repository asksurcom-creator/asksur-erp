import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

export default function CustomerOnboardingPage() {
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
              Customer Onboarding
            </h1>

            <p className="mt-2 text-slate-400">
              Manage every new customer joining Asksur.
            </p>
          </header>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <StatCard title="New Customers" value={12} />
            <StatCard title="Pending Access" value={5} />
            <StatCard title="Orientation" value={8} />
            <StatCard title="Completed" value={32} />
          </div>
          <div className="mt-10 rounded-2xl bg-slate-900 p-6">
  <h2 className="text-2xl font-bold">
    Customer Database
  </h2>

  <p className="mt-2 text-slate-400">
    All customers currently under onboarding.
  </p>

  <table className="w-full mt-6">
    <thead>
      <tr className="text-left text-slate-400 border-b border-slate-700">
        <th className="pb-3">Customer</th>
        <th>Program</th>
        <th>Status</th>
        <th>Owner</th>
        <th>Action</th>
      </tr>
    </thead>

    <tbody>

      <tr className="border-b border-slate-800">
  <td className="py-4">Tony</td>
  <td>90X</td>
  <td>Orientation</td>
  <td>Lanchenbi</td>

  <td>
  <a
    href="/customer-onboarding/tony"
    className="inline-block rounded-lg bg-blue-600 px-3 py-1 text-sm hover:bg-blue-500"
  >
    View
  </a>
</td>
</tr>

     <tr className="border-b border-slate-800">
  <td className="py-4">Anita</td>
  <td>30X</td>
  <td>Course Access</td>
  <td>Beekash</td>

  <td>
    <button className="rounded-lg bg-blue-600 px-3 py-1 text-sm hover:bg-blue-500">
      View
    </button>
  </td>
</tr>

    <tr>
  <td className="py-4">Lucky</td>
  <td>CRX</td>
  <td>Welcome Call</td>
  <td>Lanchenbi</td>

  <td>
    <button className="rounded-lg bg-blue-600 px-3 py-1 text-sm hover:bg-blue-500">
      View
    </button>
  </td>
</tr>

    </tbody>
  </table>
</div>
        </section>
      </div>
    </main>
  );
}