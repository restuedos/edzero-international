import Link from "next/link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <section className="py-32">
      <Container className="text-center">
        <h1 className="text-4xl font-bold">Halaman Tidak Ditemukan</h1>
        <p className="mt-4 text-muted-foreground">Konten yang Anda cari tidak tersedia.</p>
        <Link href="/" className="mt-8 inline-block text-sm font-semibold text-primary">
          Kembali ke Beranda
        </Link>
      </Container>
    </section>
  );
}
