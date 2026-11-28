
import Hero from "./sections/Hero";
import BirthdayMessage from "./sections/BirthdayMessage";
import OurStory from "./sections/OurStory";
import ThingsIAdore from "./sections/ThingsIAdore";
import BirthdayWish from "./sections/BirthdayWish";
import FinalSurprise from "./sections/FinalSurprise";
import Navigation from "./components/Navigation";

function App() {
  return (
    <main>
      <Navigation />

      <Hero />
      <BirthdayMessage />
      <OurStory />
      <ThingsIAdore />
      <BirthdayWish />
      <FinalSurprise />
    </main>
  );
}

export default App;
