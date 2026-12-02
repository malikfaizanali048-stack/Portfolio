import Container from "@/components/layout/Container";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  return (
    <section id="about" className="py-14 md:py-20 lg:py-32">
      <Container>
        <Reveal>
          <h2 className="font-mono text-sm uppercase tracking-[0.08em] text-text-tertiary">
            <span className="font-semibold text-accent">01</span> — About
          </h2>

          <div className="mt-6 max-w-[680px] space-y-4 text-lg leading-[1.65] text-text-secondary">
            <p>
              I&apos;m a final-year Computer Science student at COMSATS
              University Islamabad, Wah Campus, working at the intersection of
              Artificial Intelligence, Machine Learning, and DevOps.
            </p>
            <p>
              I care about closing the gap between &quot;it works on my
              laptop&quot; and &quot;it works in production.&quot; I have built
              and shipped an end-to-end MLOps pipeline using FastAPI, Docker,
              Kubernetes, MLflow, and Grafana for model deployment and
              monitoring. I evaluate models on unseen data and document
              generalization limitations rather than relying on a single
              headline metric.
            </p>
            <p>
              I&apos;m currently a research intern at the Institute of Space
              Technology (IST), working with multimodal deep learning and
              signal-processing pipelines. I&apos;m open to AI/ML, DevOps, and
              MLOps roles, internships, and research collaborations.
            </p>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
