import { HeroSection } from '../../components/Hero';
import { FeaturedDestinations } from '../../components/FeaturedDestinationsUpdated';
import { TrustSection } from '../../components/TrustSection';
import { FeaturesSection } from '../../components/FeaturesSection';
// import { InteractiveMap } from '../../components/InteractiveMap';
import { WhyChooseUsSection } from '../../components/WhyChooseUsSection';
import { ReviewsSection } from '../../components/ReviewsSection';
import { FAQSection } from '../../components/FAQSection';
import { FinalCTASection } from '../../components/FinalCTASection';

export default function HomePage() {
    return (
        <>
            <HeroSection />
            <FeaturedDestinations />
            <TrustSection />
            <FeaturesSection />
            {/* <InteractiveMap /> */}
            <WhyChooseUsSection />
            <ReviewsSection />
            <FAQSection />
        </>
    );
}
