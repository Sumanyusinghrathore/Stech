import Footer from "./components/footer/footer";
import Navbar from "./components/navbar/navbar";
import Homemainpage from "./pages/home/page";

export default function Home() {
  return (
    <div>
      <Navbar />
      <Homemainpage/>
      <Footer/>
    </div>
  );
}
