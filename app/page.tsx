import BookSection from '../components/BookSection';
import Closing from '../components/Closing';
import DataSection from '../components/DataSection';
import Faq from '../components/Faq';
import Features from '../components/Features';
import Hero from '../components/Hero';
import Nav from '../components/Nav';
import Stack from '../components/Stack';

// The page as screens (layout-v4.md): hero, the book page, features (2), the databases (the moment),
// questions, the stack (the last section, its real marks), then the close and the footer in one screen.
export default function Home() {
  return (
    <>
      <Nav />
      <main id="top">
        <Hero />
        <BookSection />
        <Features />
        <DataSection />
        <Faq />
        <Stack />
      </main>
      <Closing />
    </>
  );
}
