
import './App.css'
import Card from './Components/Card/Card'
import Container from './Components/Container/Container'
import Fotter from './Components/Fotter/Fotter'
import Hero from './Components/Hero/Hero'
import NavBar from './Components/NanBar/NavBar'

function App() {

  const ulContent = [
    {content : "Home"} ,
    { content : "About"}
  ]

  const cards = [
    {
        image: "./../public/assets/img/Image1.png" ,
        date: "Alec Whitten • 1 Jan 2023" ,
        title: "Bill Walsh leadership lessons" ,
        description: "Like to know the secrets of transforming a 2-14 team into a 3x Super Bowl winning Dynasty?"
    } ,
    {
        image: "./../public/assets/img/Image2.png" ,
        date: "Demi WIlkinson • 1 Jan 2023" ,
        title: "PM mental models" ,
        description: "Mental models are simple expressions of complex processes or relationships."
    } ,
    {
        image: "./../public/assets/img/Image3.png" ,
        date: "Candice Wu • 1 Jan 2023" ,
        title: "What is Wireframing?" ,
        description: "Introduction to Wireframing and its Principles. Learn from the best in the industry."
    } ,
    {
        image: "./../public/assets/img/Image4.png" ,
        date: "Natali Craig • 1 Jan 2023" ,
        title: "How collaboration makes us better designers" ,
        description: "Collaboration can make our teams stronger, and our individual designs better."
    } ,
    {
        image: "./../public/assets/img/Image5.png" ,
        date: "Drew Cano • 1 Jan 2023" ,
        title: "Our top 10 Javascript frameworks to use" ,
        description: "JavaScript frameworks make development easy with extensive features and functionalities."
    } ,
    {
        image: "./../public/assets/img/Image6.png" ,
        date: "Orlando Diggs • 1 Jan 2023" ,
        title: "Podcast: Creating a better CX Community" ,
        description: "Starting a community doesn’t need to be complicated, but how do you get started?"
    } 
  ]

  return (
    <>
      <NavBar name="Your Name" ulContent={ulContent} btn="Sign In"/>
      
      <Hero 
        title="Stories and interviews"
        description="Subscribe to learn about new product features, the latest in technology, solutions, and updates." 
        />

        <Container title="All Blog Posts">
          <Card cards={cards}/>
        </Container>

      <Fotter FooterText="© 2025 Blogs , vica web solutions" />

    </>

  )
}

export default App
