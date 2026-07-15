type Customer = {
  name: string;
  program: string;
  step: string;
  owner: string;
};

const customers: Customer[] = [
  {
    name: "Anita",
    program: "30X",
    step: "Course Access",
    owner: "Lanchenbi",
  },
  {
    name: "Lucky",
    program: "CRX",
    step: "Welcome Call",
    owner: "Beekash",
  },
  {
    name: "Tony",
    program: "90X",
    step: "Orientation",
    owner: "Lanchenbi",
  },
];

export default function CustomerTable() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
      <h2 className="text-xl font-semibold text-white">
        Pending Onboarding
      </h2>

      <table className="mt-6 w-full">
        <thead>
          <tr className="text-left text-slate-400">
            <th>Customer</th>
            <th>Program</th>
            <th>Current Step</th>
            <th>Owner</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer) => (
            <tr
              key={customer.name}
              className="border-t border-slate-800"
            >
              <td className="py-4">{customer.name}</td>
              <td>{customer.program}</td>
              <td>{customer.step}</td>
              <td>{customer.owner}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}