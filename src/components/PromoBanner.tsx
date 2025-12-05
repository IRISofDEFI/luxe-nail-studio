import { Sparkles } from "lucide-react";

const PromoBanner = () => {
  return (
    <div className="bg-primary text-primary-foreground py-2.5 sm:py-3 px-3 sm:px-4 text-center">
      <p className="text-xs sm:text-sm md:text-base font-medium flex items-center justify-center gap-1.5 sm:gap-2 flex-wrap">
        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
        <span>Book Now & Get ₦1,000 Off Your First Visit!</span>
        <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 flex-shrink-0" />
      </p>
    </div>
  );
};

export default PromoBanner;
