import HeroBanner from "../components/HeroBanner";
import StatCard from "../components/StatCard";
import AddTaskForm from "../components/AddTaskForm";
import TaskList from "../components/TaskList";

export default function DashboardPage() {
    return (
        <div className="mx-auto max-w-5xl space-y-6 px-4 py-6">
            <header>
                <HeroBanner>
                    <p className="mb-1.5 flex items-center gap-2 text-xs font-semibold tracking-widest text-[#8f651d] uppercase">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#b47b22]" />
                        Daily Planner
                    </p>
                    <h1 className="text-3xl font-extrabold tracking-tight text-[#162a41] sm:text-4xl">
                        Make today count<span className="text-[#8f651d]">.</span>
                    </h1>
                    <p className="mt-2 text-sm text-[#4a5b6e]">
                        A little progress goes a long way. What’s on your list today?
                    </p>
                </HeroBanner>
            </header>

            <main className="space-y-6">
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <StatCard
                        variant="blue"
                        icon={<img src={`${import.meta.env.BASE_URL}icons/list.svg`} alt="" className="h-5 w-5" />}
                        label="Total tasks"
                        value={5}
                    />
                    <StatCard
                        variant="amber"
                        icon={<img src={`${import.meta.env.BASE_URL}icons/clock.svg`} alt="" className="h-5 w-5" />}
                        label="Active tasks"
                        value={3}
                    />
                    <StatCard
                        variant="green"
                        icon={<img src={`${import.meta.env.BASE_URL}icons/done.svg`} alt="" className="h-5 w-5" />}
                        label="Completed"
                        value={2}
                    />
                </section>

                <AddTaskForm />

                <TaskList />
            </main>
        </div>
    );
}
