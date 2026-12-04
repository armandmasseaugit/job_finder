import Analyzer from "./analyzer";

export default function Home() {
  return (
    <main>
      <div className="brand">CV Analyzer</div>
      <section className="hero">
        <h1>Know where your CV stands before a recruiter does.</h1>
        <p className="lead">
          Upload your CV (PDF, DOCX or TXT) and get a score, a verdict and
          concrete advice.
        </p>
        <p className="privacy">Your CV is analyzed on the fly and never stored.</p>
      </section>
      <Analyzer />
    </main>
  );
}
