export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <p className="copy-line">
        Designed and developed by{' '}
        <span className="copy-name">Parship Chowdhury</span>
        <br />© {year}. Built in the open.
      </p>
      <div className="footer-dots" aria-hidden="true" />
    </footer>
  );
}
