import { Instagram } from "lucide-react";
import { Button } from "@/components/ui/button";
import portfolio5 from "@/assets/portfolio-5.jpg";
import portfolio6 from "@/assets/portfolio-6.jpg";
import portfolio7 from "@/assets/portfolio-7.jpg";
import portfolio8 from "@/assets/portfolio-8.jpg";
import portfolio9 from "@/assets/portfolio-9.jpg";
import portfolio1 from "@/assets/portfolio-1.jpg";

const instagramPosts = [
  { src: portfolio5, alt: "Instagram post 5" },
  { src: portfolio6, alt: "Instagram post 6" },
  { src: portfolio7, alt: "Instagram post 7" },
  { src: portfolio8, alt: "Instagram post 8" },
  { src: portfolio1, alt: "Instagram post 1" },
  { src: portfolio9, alt: "Instagram post 9" },
];

const InstagramSection = () => {
  const handleFollowClick = () => {
    window.open("https://www.tiktok.com/@nailsbydehbie?_r=1&_t=ZS-91zP25qCoGi", "_blank");
  };

  return (
    <section className="py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-8 sm:mb-10 md:mb-12">
          <span className="text-primary font-medium uppercase tracking-widest text-xs sm:text-sm">
            @nailsbydehbie
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-2 sm:mt-3 mb-3 sm:mb-4">
            Follow Us on TikTok
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-4 sm:mb-6 text-sm sm:text-base px-2">
            Get inspired daily with our latest nail designs and behind-the-scenes content.
          </p>
          <Button variant="outline" size="default" className="h-10 sm:h-11 text-sm sm:text-base" onClick={handleFollowClick}>
            <Instagram className="w-4 h-4 sm:w-5 sm:h-5" />
            Follow @nailsbydehbie
          </Button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 sm:gap-3">
          {instagramPosts.map((post, index) => (
            <a
              key={index}
              href="https://www.tiktok.com/@nailsbydehbie?_r=1&_t=ZS-91zP25qCoGi"
              target="_blank"
              rel="noopener noreferrer"
              className="relative group overflow-hidden rounded-lg sm:rounded-xl aspect-square"
            >
              <img
                src={post.src}
                alt={post.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-300 flex items-center justify-center">
                <Instagram className="w-6 h-6 sm:w-8 sm:h-8 text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstagramSection;
