import { useState } from "react";
import Home from "../home/Home";
import Card from "../card/Card";

function Login() {

    const [isLogged, setIsLogged] = useState(false);

    return (
        <>
            {
                isLogged ? (
                    <>
                        <Home
                            titulo="Componente Home"
                            texto="Bem Vindo de Volta!" img={"https://images.unsplash.com/photo-1556997685-309989c1aa82?q=80&w=1173&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"} />
                        <Card
                            titulo="Bem Vindo de Volta"
                            texto="Até mais ver!"
                            img="https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3Y2xpeXhhc252MXY4N2RzY3F2cTU5b2Vnbm9kYnc0ZDRkM2M1ZDZoaiZlcD12MV9naWZzX3NlYXJjaCZjdD1n/OdHeYw7XBk6EE/giphy.gif" />
                    </>
                ) : (
                    <div>
                        <h2>Componente Login</h2>
                        <button onClick={() => setIsLogged(true)}>Entrar</button>
                    </div>

                )
            }
        </>
    )
}

export default Login