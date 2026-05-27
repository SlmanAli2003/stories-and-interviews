import'./Card.css'

const Card = ({cards}) => {
    return (
        <>
        {cards.map((card , index) => {
            return(
                <div key={index} className='card'>
                    <img src={card.image} alt="" />
                    <p className='date'>{card.date}</p>
                    <h2 className='title'>{card.title}</h2>
                    <p className='description'>{card.description}</p>
                </div>
            )
        })}
        </>
    )
}

export default Card
