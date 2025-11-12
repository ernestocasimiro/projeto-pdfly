import Layout from "../../client/components/layout/Layout";
import { Link } from "react-router-dom";

const tools = [
  { name: "Merge PDFs", path: "merge" },
  { name: "Split PDFs", path: "split" },
  { name: "Compress PDF", path: "compress" },
  { name: "Convert PDF", path: "convert" },
];

export default function Tools() {
  return (
    <Layout>
      <section className="container py-24 text-center">
        <h1 className="text-4xl font-heading text-brand-gradient">PDF Tools</h1>
        <div className="mt-6 flex flex-col gap-3 items-center">
          {tools.map(tool => (
            <Link key={tool.path} to={`/tools/${tool.path}`} className="btn btn-primary">
              {tool.name}
            </Link>
          ))}
        </div>
      </section>
    </Layout>
  );
}
