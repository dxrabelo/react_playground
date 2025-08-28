interface homeProps {
    titulo: string;
    texto: string;
    img: string;
}

function Home(props: homeProps) {
    return (
        <div>
            <h2>{props.titulo}</h2>
            <p>{props.texto}</p>
            <img src={props.img} alt="https://images.unsplash.com/photo-1556997685-309989c1aa82?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" style={{ width: "1250px" }} />

        </div>
    );
}

export default Home;