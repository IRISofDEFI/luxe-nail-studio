import { Sparkles } from "lucide-react";

const PromoBanner = () => {
  return (
    <div className="bg-primary text-primary-foreground py-3 px-4 text-center">
      <p className="text-sm md:text-base font-medium flex items-center justify-center gap-2">
        <Sparkles className="w-4 h-4" />
        Book Now & Get ₦1,000 Off Your First Visit!
        <Sparkles className="w-4 h-4" />
      </p>
    </div>
  );
};

export default PromoBanner;
