import Container from '../components/ui/Container';
import Button from '../components/ui/Button';
import { IMAGES } from '../data/images';
import usePageTitle from '../hooks/usePageTitle';

export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <Container className="flex flex-col items-center py-20 text-center sm:py-28">
      <img src={IMAGES.chipsOpenBag} alt="An open bag of chips" className="aspect-square w-48 rounded-full border-4 border-white object-cover shadow-lift" />
      <h1 className="mt-6 font-display text-4xl text-forest sm:text-5xl">This page got eaten.</h1>
      <p className="mt-3 max-w-md text-charcoal-600">The page you’re looking for doesn’t exist or has moved. Let’s get you back to the good stuff.</p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button to="/">Back to Home</Button>
        <Button to="/shop" variant="outline">Shop Products</Button>
      </div>
    </Container>
  );
}
