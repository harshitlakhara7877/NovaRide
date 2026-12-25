export default function Logo({ className = "" }) {
  return (
    <div
      className={`
        inline-flex
        items-center
        rounded-full
        bg-white
        px-3
        py-1.5
        shadow-sm
        ${className}
      `}
    >
      <span className="text-xl font-bold italic tracking-tight text-black">
        Nova<span className="text-rose-500">Ride</span>
      </span>
    </div>
  );
}