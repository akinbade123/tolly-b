import Container from '../ui/Container';
import ChipsConfigurator from '../product/ChipsConfigurator';

export default function ChipsShowcase() {
  return (
    <section className="bg-cream-200 py-16 sm:py-24">
      <Container>
        <ChipsConfigurator />
      </Container>
    </section>
  );
}
