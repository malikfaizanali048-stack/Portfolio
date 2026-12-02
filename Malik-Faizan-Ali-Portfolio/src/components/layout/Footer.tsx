import Container from "@/components/layout/Container";

export default function Footer() {
  return (
    <footer className="border-t border-border-subtle">
      <Container className="flex h-16 items-center">
        <p className="font-mono text-xs text-text-tertiary">
          © {new Date().getFullYear()} Malik Faizan Ali
        </p>
      </Container>
    </footer>
  );
}
