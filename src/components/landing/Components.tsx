import { ThemeCode } from '../showcase/ThemeCode';
import Container from '../common/Container';
import SectionHeading from '../common/SectionHeading';
import { ThemeToggleButton } from '../common/ThemeSwitch';

export default function Components() {
  return (
    <section
      id="components"
      aria-label="Components"
      className="mt-14 scroll-mt-24"
    >
      <Container>
        <SectionHeading subHeading="Interactive" heading="Components" />
        <figure className="mt-6 sm:mt-8">
          <div className="grid h-44 place-items-center rounded-3xl bg-muted sm:h-52 dark:bg-neutral-900/70">
            <ThemeToggleButton />
          </div>
          <figcaption className="mt-2 flex items-center justify-between px-0.5 font-medium">
            Theme toggle
            <ThemeCode />
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
