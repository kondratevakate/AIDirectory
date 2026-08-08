export default function Loading() {
  return (
    <div className="container-default">
      <div
        className="skeleton padding-top-56px padding-bottom-8px"
        style={{ height: 48, maxWidth: 200 }}
      />
      <div
        className="skeleton margin-bottom-40px"
        style={{ height: 16, maxWidth: 160 }}
      />
      <div
        className="skeleton margin-bottom-56px"
        style={{ height: 56, maxWidth: 600 }}
      />
      <div className="collection-list padding-bottom-40px">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="card skeleton" style={{ minHeight: 200 }} />
        ))}
      </div>
    </div>
  )
}
