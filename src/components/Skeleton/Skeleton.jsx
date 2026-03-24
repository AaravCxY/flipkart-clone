import './Skeleton.css';

/**
 * Reusable Skeleton shimmer component.
 * @param {{ width, height, borderRadius, className, style, count, gap }} props
 */
export default function Skeleton({
  width = '100%',
  height = '16px',
  borderRadius = '4px',
  className = '',
  style = {},
  count = 1,
  gap = '10px',
}) {
  if (count > 1) {
    return (
      <div className={`skeleton-group ${className}`} style={{ gap, ...style }}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            className="skeleton"
            style={{ width, height, borderRadius }}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`skeleton ${className}`}
      style={{ width, height, borderRadius, ...style }}
    />
  );
}

/* ── Card skeleton preset ── */
export function SkeletonCard() {
  return (
    <div className="skeleton-card">
      <Skeleton height="200px" borderRadius="0" />
      <div className="skeleton-card__body">
        <Skeleton width="90%" height="14px" />
        <Skeleton width="50%" height="12px" />
        <Skeleton width="40%" height="18px" />
        <Skeleton width="100%" height="38px" style={{ marginTop: '6px' }} />
      </div>
    </div>
  );
}

/* ── Product Detail skeleton preset ── */
export function SkeletonProductDetail() {
  return (
    <div className="skeleton-pd">
      <div className="skeleton-pd__left">
        <Skeleton height="400px" />
        <div className="skeleton-pd__thumbs">
          <Skeleton width="80px" height="80px" />
          <Skeleton width="80px" height="80px" />
          <Skeleton width="80px" height="80px" />
        </div>
      </div>
      <div className="skeleton-pd__right">
        <Skeleton width="30%" height="12px" />
        <Skeleton width="80%" height="22px" />
        <Skeleton width="60%" height="16px" />
        <Skeleton width="35%" height="14px" />
        <Skeleton width="50%" height="20px" />
        <Skeleton width="100%" height="1px" style={{ margin: '12px 0' }} />
        <Skeleton count={3} height="14px" gap="8px" />
        <div className="skeleton-pd__btns">
          <Skeleton width="48%" height="48px" borderRadius="4px" />
          <Skeleton width="48%" height="48px" borderRadius="4px" />
        </div>
      </div>
    </div>
  );
}
