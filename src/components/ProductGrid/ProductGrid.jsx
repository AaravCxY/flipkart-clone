import ProductCard from '../ProductCard/ProductCard';
import { SkeletonCard } from '../Skeleton/Skeleton';
import EmptyState from '../EmptyState/EmptyState';
import './ProductGrid.css';

export default function ProductGrid({ products = [], loading = false, skeletonCount = 8 }) {
  if (loading) {
    return (
      <div className="pg">
        {Array.from({ length: skeletonCount }).map((_, i) => (
          <SkeletonCard key={i} />
        ))}
      </div>
    );
  }

  if (!products.length) {
    return (
      <EmptyState
        icon="📦"
        title="No products found"
        subtitle="Try adjusting your filters or search query"
        actionLabel="Browse All"
        actionTo="/products"
      />
    );
  }

  return (
    <div className="pg">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
