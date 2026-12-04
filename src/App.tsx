import Hero from "./sections/Hero";
import About from "./sections/About";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";
import NavBar from "./sections/NavBar";
import SongSection from "./sections/Songs";
import { useState } from "react";

function App() {

  const [enquirySubject, setEnquirySubject] = useState("");
  const [openEnquiry, setOpenEnquiry] = useState(false);
  const [scrollToContact, setScrollToContact] = useState(false);


  const handleSongEnquiry = (songTitle: string) => {
    setEnquirySubject(`Enquiry about: ${songTitle}`);
    setOpenEnquiry(true);
    setScrollToContact(true);
  };

  
  return (

    <div className="flex min-h-screen flex-col">
      <NavBar />

      <main className="flex-1">
        <Hero />

        <SongSection onEnquire={handleSongEnquiry} />

        <About />

        // Contact section is now handled by the Contact component, which is rendered below
        <Contact
          initialSubject={enquirySubject}
          isOpen={openEnquiry}
          scrollToContact={scrollToContact}
          onScrolled={() => setScrollToContact(false)}
          onClose={() => setOpenEnquiry(false)}
        />
      </main>

      <Footer />
    </div>
  );
}

export default App;