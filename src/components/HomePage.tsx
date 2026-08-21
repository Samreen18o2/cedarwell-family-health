import { AppointmentForm } from "./AppointmentForm";
import { CallToAction } from "./CallToAction";
import { CareTeam } from "./CareTeam";
import { Faq } from "./Faq";
import { FloatingCTA } from "./FloatingCTA";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { HealthSurvey } from "./HealthSurvey";
import { Hero } from "./Hero";
import { PatientJourney } from "./PatientJourney";
import { Services } from "./Services";
import { StatsBar } from "./StatsBar";
import { SkipLink } from "./SkipLink";
import { Testimonials } from "./Testimonials";
import { WhyCedarwell } from "./WhyCedarwell";

export function HomePage() {
  return (
    <>
      <SkipLink />
      <Header />
      <main id="main" className="pb-24 lg:pb-0">
        <Hero />
        <StatsBar />
        <Services />
        <HealthSurvey />
        <WhyCedarwell />
        <CareTeam />
        <PatientJourney />
        <Testimonials />
        <AppointmentForm />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
      <FloatingCTA />
    </>
  );
}
