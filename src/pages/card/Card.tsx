interface cardProps {
    titulo: string;
    texto: string;
    op?: number;
    img: string;
}

function Card(props: cardProps) {
    return (
        <div>
            <h1>Card</h1>
            <h2>{props.titulo}</h2>
            <p>{props.texto}</p>
            <p>Op: {props.op}</p>
            <img src={props.img} alt="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y2xpeXhhc252MXY4N2RzY3F2cTU5b2Vnbm9kYnc0ZDRkM2M1ZDZoaiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/OdHeYw7XBk6EE/giphy.gif" style={{ width: "1250px" }} />
        </div>
    )
}

export default Card