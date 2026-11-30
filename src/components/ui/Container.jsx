import { classNames } from '../../utils/format';

export default function Container({ className, children, as: Tag = 'div' }) {
  return <Tag className={classNames('mx-auto w-full max-w-site px-4 sm:px-6 lg:px-10', className)}>{children}</Tag>;
}
