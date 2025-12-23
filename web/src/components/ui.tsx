export function LoadingCard({ title = "Loading..." }: { title?: string }) {
  return (
    <div className="card bg-base-100 shadow">
      <div className="card-body">
        <div className="skeleton h-6 w-40" />
        <div className="skeleton h-4 w-full mt-4" />
        <div className="skeleton h-4 w-5/6" />
        <div className="skeleton h-4 w-4/6" />
        <div className="text-sm opacity-60 mt-4">{title}</div>
      </div>
    </div>
  );
}

export function ErrorCard({ message, onRetry }: { message: string; onRetry?: () => void }) {
  return (
    <div className="alert alert-error shadow">
      <div className="flex-1">
        <div className="font-semibold">Error</div>
        <div className="text-sm opacity-90">{message}</div>
      </div>
      {onRetry ? (
        <button className="btn btn-sm" onClick={onRetry}>
          Retry
        </button>
      ) : null}
    </div>
  );
}

export function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mb-3">
      <div className="text-xl font-bold">{title}</div>
      {subtitle ? <div className="text-sm opacity-70 mt-1">{subtitle}</div> : null}
    </div>
  );
}

