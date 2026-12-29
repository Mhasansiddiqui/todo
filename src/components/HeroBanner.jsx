export default function HeroBanner({ children }) {
    return (
        <section className="relative overflow-hidden rounded-2xl border border-[#f3dc9f] bg-[#fff1c7] px-7 py-6 sm:px-9 sm:py-7">
            <div className="relative z-10 max-w-xl">
                {children}
            </div>

            <img
                src={`${import.meta.env.BASE_URL}icons/heroart.svg`}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute right-2 bottom-0 hidden h-full w-auto sm:block"
            />
        </section>
    );
}