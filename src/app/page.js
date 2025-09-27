import Banner from "@/components/Home/Banner";
import Platform from "@/components/Home/Platform";
import Testimonial from "@/components/Home/Testimonial";
import Image from "next/image";
import '@/styles/layout/Home.scss'
import Faq from "@/components/Home/Faq";
import Footer from "@/components/Footer/Footer";

export default function Home() {
  return (
    <div>
      <Banner />
      <div className="bg-globe-left">
        <Image src={'/crypto/bg-images/glob-left.png'} fill alt="globe left" className="globe-left" />
        <Platform />
        <Testimonial />
      </div>
      <div className="bg-globe-right">
        <Image src={'/crypto/bg-images/globe-right.png'} fill alt="globe left" className="globe-right" />
        <Faq />
        <Footer/>
      </div>
    </div>
  );
}
