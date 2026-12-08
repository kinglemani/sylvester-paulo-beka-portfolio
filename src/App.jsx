import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Ventures from "./sections/Ventures";
import Leadership from "./sections/Leadership";
import Initiatives from "./sections/Initiatives";
import Experience from "./sections/Experience";
import Contact from "./sections/Contact";
import Footer from "./components/Footer";

function App() {
	return (
		<>
			<Navbar />

			<main id="home" className="min-h-[200vh] px-6 pt-32">
				<Hero />
				<About />
				<Ventures />
				<Leadership />
				<Initiatives />
				<Experience />
				<Contact />
				<Footer />
			</main>
		</>
	);
}

export default App;
