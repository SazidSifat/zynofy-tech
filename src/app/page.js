import Banner from "@/Components/Home/Banner";
import BenefitsWithUs from "@/Components/Home/BenefitsWithUs";
import OurClientsSay from "@/Components/Home/OurClientsSay";
import OurProjects from "@/Components/Home/OurProjects";
import OurServices from "@/Components/Home/OurServices";
import 'aos/dist/aos.css';



export default function Home() {
  return (
    <>
      <Banner />
      <OurServices />
      <BenefitsWithUs />
      <OurProjects />
      <OurClientsSay />
    </>
  );
}
