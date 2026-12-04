import Analyzer from "./analyzer";

export default function Home() {
  return (
    <main>
      <h1>CV Analyzer</h1>
      <p className="lead">
        Upload your CV (PDF, DOCX or TXT) and get a score, a verdict and
        concrete advice.
      </p>
      <Analyzer />
    </main>
  );
}
