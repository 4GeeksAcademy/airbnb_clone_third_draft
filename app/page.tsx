import MondrianGrid from '../airbed/src/components/layout/MondrianGrid';
import NavBar from '../airbed/src/components/layout/NavBar';
import HeroCell from '../airbed/src/components/home/HeroCell';
import SearchBar from '../airbed/src/components/home/SearchBar';
import FeaturedRow from '../airbed/src/components/home/FeaturedRow';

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
