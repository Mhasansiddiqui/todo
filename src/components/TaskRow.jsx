const PRIORITY_STYLES = {
    High: {
        pill: "bg-[#fde8e8] text-[#b42318]",
        dot: "bg-[#d92d20]",
    },
    Medium: {
        pill: "bg-[#fef3c7] text-[#92400e]",
        dot: "bg-[#d97706]",
    },
    Low: {
        pill: "bg-[#dcfce7] text-[#166534]",
        dot: "bg-[#16a34a]",
    },
};

export default function TaskRow({ title, priority, dueDate, completed = false }) {
    const priorityStyle = PRIORITY_STYLES[priority] ?? PRIORITY_STYLES.Medium;

    return (
        <tr className="border-b border-slate-100 last:border-b-0">
            <td className="w-10 py-4 pl-6 pr-2">
                {completed ? (
                    <span className="flex h-5 w-5 items-center justify-center rounded-md bg-[#1f7a5a]">
                        <img src={`${import.meta.env.BASE_URL}icons/check.svg`} alt="" className="h-3.5 w-3.5 brightness-0 invert" />
                    </span>
                ) : (
                    <span className="block h-5 w-5 rounded-md border border-slate-300 bg-white" />
                )}
            </td>

            <td className="py-4 pr-4">
                <span
                    className={`text-sm font-medium ${completed ? "text-slate-400 line-through" : "text-[#162a41]"
                        }`}
                >
                    {title}
                </span>
            </td>

            <td className="py-4 pr-4">
                <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${priorityStyle.pill}`}
                >
                    <span className={`h-1.5 w-1.5 rounded-full ${priorityStyle.dot}`} />
                    {priority}
                </span>
            </td>

            <td className="py-4 pr-4">
                <span className="inline-flex items-center gap-1.5 text-sm text-slate-500">
                    <img src={`${import.meta.env.BASE_URL}icons/calendar.svg`} alt="" className="h-4 w-4 opacity-70" />
                    {dueDate}
                </span>
            </td>

            <td className="py-4 pr-6 text-right">
                <div className="inline-flex items-center gap-3">
                    <button type="button" aria-label="Edit task" className="opacity-65 hover:opacity-100">
                        <img src={`${import.meta.env.BASE_URL}icons/edit.svg`} alt="" className="h-4 w-4" />
                    </button>
                    <button type="button" aria-label="Delete task" className="opacity-65 hover:opacity-100">
                        <img src={`${import.meta.env.BASE_URL}icons/trash.svg`} alt="" className="h-4 w-4" />
                    </button>
                </div>
            </td>
        </tr>
    );
}
