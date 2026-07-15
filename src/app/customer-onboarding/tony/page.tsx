import Sidebar from "../../components/Sidebar";

export default function TonyPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 p-8">
          <p className="text-sm text-slate-400">
            Customer Onboarding
          </p>

          <h1 className="mt-1 text-4xl font-bold">
            Tony&apos;s Customer Profile
          </h1>

          <p className="mt-3 text-slate-400">
            Track Tony&apos;s onboarding progress in one place.
          </p>

          <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h2 className="text-2xl font-bold">
              Customer Details
            </h2>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div>
                <p className="text-sm text-slate-400">Name</p>
                <p className="mt-1 text-lg">Tony</p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Program</p>
                <p className="mt-1 text-lg">90X</p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Status</p>
                <p className="mt-1 text-lg">Orientation</p>
              </div>

              <div>
                <p className="text-sm text-slate-400">Owner</p>
                <p className="mt-1 text-lg">Lanchenbi</p>
              </div>
            </div>
            <div className="mt-8 rounded-2xl bg-slate-900 border border-slate-800 p-6">

  <h2 className="text-2xl font-bold">
    Onboarding Progress
  </h2>

  <div className="mt-6 space-y-4">
    <p>✅ Payment Received</p>
    <p>✅ Welcome Call Completed</p>
    <p>🟡 Course Access Pending</p>
    <p>⬜ WhatsApp Group</p>
    <p>⬜ Orientation</p>
    <p>⬜ First Assignment</p>
    <p>⬜ Support Call</p>
    <p>⬜ Graduation</p>
  </div>

</div>

<div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
  <h2 className="text-2xl font-bold">
    Documents
  </h2>

  <div className="mt-6 space-y-3">
    <p>✅ Payment Screenshot</p>
    <p>✅ Aadhaar Card</p>
    <p>⬜ GST Certificate</p>
    <p>⬜ Agreement Signed</p>
    <p>⬜ Business Logo</p>
  </div>
</div>

<div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
  <h2 className="text-2xl font-bold">
    Notes
  </h2>

  <div className="mt-6 space-y-4">
    <div className="rounded-lg bg-slate-800 p-4">
      <p className="text-sm text-slate-400">
        15 July 2026
      </p>

      <p className="mt-2">
        Customer completed welcome call successfully.
      </p>
    </div>

    <div className="rounded-lg bg-slate-800 p-4">
      <p className="text-sm text-slate-400">
        16 July 2026
      </p>

      <p className="mt-2">
        Waiting for GST Certificate before activation.
      </p>
    </div>
  </div>
</div>
          </div>
        </section>
      </div>
    </main>
  );
}