import Hero from "../components/Home/Hero";
import ServicesSection from "../components/Home/ServicesOverview";
import AboutSection from "../components/Home/AboutPreview";
import ProcessSection from "../components/Home/Process";
import TestimonialsSection from "../components/Home/Testimonials";
import HomeCTA from "../components/Home/HomeCTA";

const Home = () =>{
	return(
		<>
		<Hero/>
		<ServicesSection/>
		<AboutSection/>
		<ProcessSection/>
		<TestimonialsSection/>
		<HomeCTA/>
		
		</>
	)
}

export default Home;