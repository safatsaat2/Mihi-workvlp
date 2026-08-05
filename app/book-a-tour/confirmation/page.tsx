import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { TourConfirmation } from "@/components/forms/TourConfirmation";

export const metadata: Metadata = {
  title: "Tour Confirmed",
  description: "Your Workvlp tour booking has been confirmed.",
  robots: { index: false, follow: false },
};

export default function TourConfirmationPage() {
  return (
    <section className="py-14 lg:py-20">
      <Container size="narrow" className="lg:max-w-3xl">
        <TourConfirmation />
      </Container>
    </section>
  );
}
