import { classNames } from '../../utils/format';

/** Small product thumbnail for cart lines and order summaries. */
export default function LineThumb({ line, className }) {
  return (
    <div className={classNames('shrink-0 overflow-hidden bg-cream-200', className)}>
      <img src={line.media?.photo} alt="" className="h-full w-full object-cover" />
    </div>
  );
}
