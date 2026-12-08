import { TalkCtaButton } from './TalkCtaButton';

export function TalkCta() {
  return (
    <section className="talk-cta" aria-label="Let’s talk">
      <p className="talk-cta-copy rv">
        Still reading? That means something clicked. Let’s talk.
      </p>
      <TalkCtaButton className="rv" />
    </section>
  );
}
