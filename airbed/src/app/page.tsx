import MondrianGrid from '../components/layout/MondrianGrid';
import NavBar from '../components/layout/NavBar';
import HeroCell from '../components/home/HeroCell';
import SearchBar from '../components/home/SearchBar';
import FeaturedRow from '../components/home/FeaturedRow';

export default function HomePage() {
  return (
    <MondrianGrid className="min-h-screen grid-rows-[auto,1fr,auto]">
      <NavBar />
      <main className="p-8">
        <HeroCell />
        <SearchBar />
        <FeaturedRow />
      </main>
    </MondrianGrid>
  );
}
