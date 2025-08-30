// components/ui/Loading.tsx
type LoadingProps = {
  title?: string;
  cards?: number;
  gridClassName?: string;
};

export default function Loading({
  title,
  cards = 6,
  gridClassName = "grid grid-cols-1 lg:grid-cols-2 2xl:grid-cols-3 gap-5 mt-5",
}: LoadingProps) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full">
        {title && <h1 className="text-2xl my-10 text-center">{title}</h1>}
        <div className={`${gridClassName} max-w-6xl mx-auto`}>
          {Array.from({ length: cards }).map((_, i) => (
            <div key={i} className="animate-pulse rounded-xl border p-4 space-y-4 bg-white">
              <div className="h-6 bg-slate-200 rounded w-1/2" />
              <div className="h-4 bg-slate-200 rounded w-full" />
              <div className="h-4 bg-slate-200 rounded w-2/3" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
