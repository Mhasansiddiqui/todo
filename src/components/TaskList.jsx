import TaskRow from "./TaskRow";

const SAMPLE_TASKS = [
    { id: 1, title: "Review the weekly project plan", priority: "High", dueDate: "Dec 29, 2026", completed: false },
    { id: 2, title: "Send design feedback to the team", priority: "Medium", dueDate: "Dec 30, 2026", completed: false },
    { id: 3, title: "Pick up groceries on the way home", priority: "Low", dueDate: "Dec 30, 2026", completed: false },
    { id: 4, title: "Book a dentist appointment", priority: "Medium", dueDate: "Dec 31, 2026", completed: true },
    { id: 5, title: "Water the plants", priority: "Low", dueDate: "Dec 29, 2026", completed: true },
];

export default function TaskList() {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-6 py-4">
                <h2 className="text-lg font-bold text-[#162a41]">My tasks</h2>

                <div className="inline-flex items-center gap-1 rounded-xl bg-slate-100 p-1 text-sm">
                    <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 font-semibold text-[#162a41] shadow-xs"
                    >
                        <span>All</span>
                        <span className="rounded-full bg-[#fff1c7] px-1.5 py-0.5 text-xs font-bold text-[#8f651d]">
                            5
                        </span>
                    </button>
                    <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium text-slate-600 hover:text-[#162a41]"
                    >
                        <span>Active</span>
                        <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-xs font-semibold text-slate-600">
                            3
                        </span>
                    </button>
                    <button
                        type="button"
                        className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 font-medium text-slate-600 hover:text-[#162a41]"
                    >
                        <span>Completed</span>
                        <span className="rounded-full bg-slate-200 px-1.5 py-0.5 text-xs font-semibold text-slate-600">
                            2
                        </span>
                    </button>
                </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="border-b border-slate-100 text-xs font-semibold tracking-wider text-slate-400 uppercase">
                            <th className="w-10 py-3 pl-6 pr-2" />
                            <th className="py-3 pr-4">Task</th>
                            <th className="py-3 pr-4">Priority</th>
                            <th className="py-3 pr-4">Due date</th>
                            <th className="py-3 pr-6 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {SAMPLE_TASKS.map((task) => (
                            <TaskRow key={task.id} {...task} />
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="border-t border-slate-100 px-6 py-3.5 text-sm text-slate-500">
                Showing 5 of 5 tasks
            </div>
        </section>
    );
}
