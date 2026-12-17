import { useEffect, useState } from "react";
import { Booking } from "@/components/Booking";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { About, Questions, Reviews } from "@/components/Info";
import { Prices } from "@/components/Prices";
import { defaults, type Content } from "@/lib/content";
import { store } from "@/lib/store";

const Home = () => {
  const [content, setContent] = useState<Content | null>(null);
  const [serviceId, setServiceId] = useState("");

  useEffect(() => {
    store.load().then(setContent, () => setContent(defaults));
  }, []);

  if (!content) return <div className="min-h-dvh" aria-busy="true" />;

  return (
    <>
      <Header notice={content.notice} />
      <main>
        <Hero content={content} />
        <Gallery photos={content.photos} />
        <Prices services={content.services} onPick={setServiceId} />
        <Booking content={content} serviceId={serviceId} onService={setServiceId} />
        <About content={content} />
        <Reviews reviews={content.reviews} />
        <Questions faqs={content.faqs} />
      </main>
      <Footer content={content} />
    </>
  );
};

export default Home;
