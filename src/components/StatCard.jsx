const VARIANTS = {
    blue: {
        card: "border-[#dbe4ff] bg-[#f4f7ff]",
        iconBg: "bg-[#e1e9ff]",
    },
    amber: {
        card: "border-[#f6e2b3] bg-[#fff7e2]",
        iconBg: "bg-[#fde8b8]",
    },
    green: {
        card: "border-[#ccebd8] bg-[#effaf3]",
        iconBg: "bg-[#d3f0de]",
    },
};

export default function StatCard({ variant = "blue", icon, label, value }) {
    const styles = VARIANTS[variant] ?? VARIANTS.blue;

    return (
        <div className={`flex items-center gap-4 rounded-2xl border px-5 py-4 ${styles.card}`}>
            <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${styles.iconBg}`}>
                {icon}
            </div>
            <div>
                <p className="text-sm font-medium text-slate-500">{label}</p>
                <p className="text-2xl font-bold text-slate-900">{value}</p>
            </div>
        </div>
    );
}
