
import Hero from '../components/Hero/Hero'
import Services from '../components/Services/Services'
import Banner from '../components/Banner/Banner'
import Products from '../components/Products/Products'
import Banner2 from '../components/Banner/Banner2'
import Blog from '../components/Blogs/Blogs'
import Footer from '../components/Footer/Footer'
import PricingHero from '../components/PricingHero'
import HeroSection from '../components/HeroSection'
import HowItWorks from '../components/HowItWorks'


const Home = () => {

  return (
    <div className='bg-[#1a191b]'>
      <Hero/>
      <Services/>
      <Banner />
    <HeroSection/>
    <HowItWorks/>
      <Banner2/>
      <Blog/>
      <Footer/>
    </div>
  )
}

export default Home
