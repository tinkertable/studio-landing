import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Philosophy } from "@/components/Philosophy";
import { Journey } from "@/components/Journey";
import { Lessons } from "@/components/Lessons";
import { Trainers } from "@/components/Trainers";
import { Reviews } from "@/components/Reviews";
import { Membership } from "@/components/Membership";
import { ReservationForm } from "@/components/ReservationForm";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <Philosophy />
        <Journey />
        <Lessons />
        <Trainers />
        <Reviews />
        <Membership />
        <ReservationForm />
      </main>
      <Footer />
    </>
  );
}
