export default function Sidebar() {
  return (
    <aside className="min-h-screen w-72 border-r border-slate-800 bg-slate-900 p-6">
      <h1 className="text-3xl font-bold text-white">
        Operations
      </h1>

      <p className="mt-2 text-slate-400">
        Asksur ERP
      </p>

      <nav className="mt-10 space-y-4">
        <a
          href="/"
          className="block text-slate-300 hover:text-white"
        >
          Dashboard
        </a>

        <a
          href="/customer-onboarding"
          className="block text-slate-300 hover:text-white"
        >
          Customer Onboarding
        </a>

        <a
          href="#"
          className="block text-slate-300 hover:text-white"
        >
          Task Center
        </a>

        <a
          href="#"
          className="block text-slate-300 hover:text-white"
        >
          Escalations
        </a>

        <a
          href="#"
          className="block text-slate-300 hover:text-white"
        >
          Reports
        </a>

        <a
          href="#"
          className="block text-slate-300 hover:text-white"
        >
          Settings
        </a>
      </nav>
    </aside>
  );
}