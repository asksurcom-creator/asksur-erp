type Task = {
  task: string;
  owner: string;
  priority: string;
  status: string;
};

const tasks: Task[] = [
  {
    task: "Verify payment for new customer",
    owner: "Lanchenbi",
    priority: "Critical",
    status: "In Progress",
  },
  {
    task: "Grant 30X course access",
    owner: "Lanchenbi",
    priority: "High",
    status: "Pending",
  },
  {
    task: "Schedule customer orientation",
    owner: "Beekash",
    priority: "Medium",
    status: "Assigned",
  },
];

export default function TaskCenter() {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900">
      <div className="border-b border-slate-800 p-6">
        <h2 className="text-xl font-semibold text-white">
          Today&apos;s Operations Tasks
        </h2>

        <p className="mt-1 text-sm text-slate-400">
          Work assigned to the Operations team for today.
        </p>
      </div>

      <div className="divide-y divide-slate-800">
        {tasks.map((item) => (
          <div
            key={item.task}
            className="grid gap-4 p-6 md:grid-cols-4 md:items-center"
          >
            <p className="font-medium text-white">{item.task}</p>

            <div>
              <p className="text-xs text-slate-500">Owner</p>
              <p className="mt-1 text-sm text-slate-300">{item.owner}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Priority</p>
              <p className="mt-1 text-sm text-slate-300">{item.priority}</p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Status</p>
              <span className="mt-1 inline-block rounded-full bg-slate-800 px-3 py-1 text-xs text-slate-200">
                {item.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}