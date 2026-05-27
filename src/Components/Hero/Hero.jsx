import  './Hero.css'

const Hero = ({title , description }) => {
    return (
        <div className='hero'>
            <h1>{title}</h1>
            <p>{description}</p>
            <form action="">
                <input type="email" placeholder='Enter your email' className='email'/>
                <input type="submit" value="Subscribe" className='Subscribe' />
            </form>
        
        </div>
    )
}

export default Hero
