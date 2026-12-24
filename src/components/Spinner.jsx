export default function Spinner({ label = "Loading...", className = "min-h-[50vh]" }) {
  return (
    <div className={`flex ${className} flex-col items-center justify-center gap-3`}>
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-800 border-t-blue-500" />
      {label && <p className="text-xs text-gray-500">{label}</p>}
    </div>
  );
}
