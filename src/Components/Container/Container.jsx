import './Container.css'

const Container = ({children , title}) => {
    return (
        <>
        <h1 className='container-title'>{title}</h1>
        <div className='container'>
            {children}
        </div>
        </>
    )
}

export default Container
