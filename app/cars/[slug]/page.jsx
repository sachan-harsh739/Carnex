import { notFound } from "next/navigation";
import { CARS } from "@/app/data/home";
import { CAR_DETAILS } from "@/app/data/site";
import { Header } from "../../components/home/Header";
import { Footer } from "../../components/home/Footer";
import { CarDetail } from "./CarDetail";

export function generateStaticParams() {
  return CARS.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  return { title: car ? `${car.name} · CARNEX` : "Car not found · CARNEX" };
}

export default async function CarPage({ params }) {
  const { slug } = await params;
  const car = CARS.find((c) => c.slug === slug);
  if (!car) notFound();

  const similar = CARS.filter((c) => c.slug !== car.slug && c.tags.some((t) => t !== "popular" && car.tags.includes(t))).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col bg-slate-100 text-navy">
      <Header />
      <main className="flex-1 px-4 py-8 sm:px-8 sm:py-10">
        <CarDetail car={car} detail={CAR_DETAILS[car.slug]} similar={similar} />
      </main>
      <Footer />
    </div>
  );
}
