import Slide1 from "./components/slide1";
import Slide3 from "./components/slide3";
import Slide2 from "./components/slide2";
import Slide4 from "./components/slide4";
import Slide5 from "./components/slide5";
import Slide6 from "./components/slide6";
import Footer from "./components/footer";

export default function Home() {
  return (
    <div className="h-screen w-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth scrollbar-hide">
      <div className="snap-center flex-shrink-0">
        <Slide1 />
      </div>
      <div className="snap-center flex-shrink-0">
        <Slide2 />
      </div>
      <div className="snap-center flex-shrink-0">
        <Slide3 />
      </div>
      <div className="snap-center flex-shrink-0">
        <Slide4 />
      </div>
      <div className="snap-center flex-shrink-0">
        <Slide5 />
      </div>
      <div className="snap-center flex-shrink-0">
        <Slide6 />
      </div>
      <div className="snap-center flex-shrink-0">
        <Footer />
      </div>
    </div>
  );
}
