import { classNames } from '../../utils/format';

/** A product's main photo (product.media.photo), cropped to fill its frame. */
export default function ProductMedia({ product, className, imgClassName, eager = false }) {
  return (
    <div className={classNames('overflow-hidden bg-cream-200', className)}>
      <img
        src={product.media.photo}
        alt={product.name}
        loading={eager ? 'eager' : 'lazy'}
        className={classNames('h-full w-full object-cover', imgClassName)}
      />
    </div>
  );
}
