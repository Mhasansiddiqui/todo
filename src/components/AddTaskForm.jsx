export default function AddTaskForm() {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#fff1c7] text-base font-bold text-[#8f651d]">
                    +
                </span>
                <h2 className="text-lg font-bold text-[#162a41]">Add a task</h2>
            </div>

            <form className="grid grid-cols-1 items-end gap-3 sm:grid-cols-[1fr_180px_160px_auto]">
                <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Task title
                    </label>
                    <input
                        type="text"
                        placeholder="What do you need to do?"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-[#f5b62f] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Due date
                    </label>
                    <input
                        type="date"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#f5b62f] focus:outline-none"
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-semibold text-slate-700">
                        Priority
                    </label>
                    <select
                        defaultValue="Medium"
                        className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:border-[#f5b62f] focus:outline-none"
                    >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                    </select>
                </div>

                <button
                    type="button"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#f7cb5b] px-5 py-2.5 text-sm font-semibold text-[#162a41] transition hover:bg-[#f5be3b]"
                >
                    <span>+</span>
                    <span>Add task</span>
                </button>
            </form>
        </section>
    );
}
