import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-24 text-center">
      <p className="font-mono text-7xl">{"{ 404 }"}</p>
      <p className="mt-4 text-lg">Esta página no existe.</p>
      <Link href="/" className="btn btn-primary mt-8">
        Volver al inicio
      </Link>
    </div>
  );
}
