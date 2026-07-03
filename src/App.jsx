
import Cards from "./components/Cards"
import Hero from "./components/Hero"
import Navbar from "./components/Navbar"
import Section2 from "./components/Section2"
import Counter from "./components/Counter"
import BottomCard from "./components/BottomCard"

function App() {
  

  return (
    <div className="main">
        <Navbar/>
        <Hero />
        <Section2/>
        <Cards/>
        <Counter/>
        <BottomCard/>
    </div>

  )
}

export default App
