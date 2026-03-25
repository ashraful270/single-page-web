
import Agency from './components/Agency/Agency'
import End from './components/End/End'
import Banner from './components/Navbar/Banner/Banner'
import Navbar from './components/Navbar/Navbar'
import SuccessRate from './components/Navbar/SuccessRate/SuccessRate'
import Review from './components/Review/Review'
import Service from './components/Service/Service'
import Why from './components/Why/Why'
import Work from './components/Work/Work'
function App() {
  return (
    <>
    <Navbar></Navbar>
    <Banner></Banner>
    <SuccessRate></SuccessRate>
    <Service></Service>
    <Work></Work>
    <Agency></Agency>
    <Review></Review>
    <Why></Why>
    <End></End>
    </>
  )
}

export default App
