import Banner from "../components/Banner"
import Populardish from "../components/DishesSlider"
import Multipleservice from "../components/multipleservice"
import RegularMenu from "../components/RegularMenu"
import Doyouhave from "../components/doyouhavedinner"
import CustomerSay from '../components/CastomerSays'
import MeetOurChefs from '../components/OurChef'

const Home = () => {
  return (
    <>
      <Banner/>
      <Populardish/>
      <Multipleservice/>
      <RegularMenu/>
      <Doyouhave/>
      <CustomerSay/>
      <MeetOurChefs/>
    </>
  )
}

export default Home
