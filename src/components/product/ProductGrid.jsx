import ProductCard from './ProductCard';
import { classNames } from '../../utils/format';

export default function ProductGrid({ products, className, cols = 4 }) {
  const colCls = cols === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-3 xl:grid-cols-4';
  return (
    <div className={classNames('grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 sm:gap-6', colCls, className)}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
