import { Link } from "react-router";

export default function NaoEncontrada() {
    return (
        <main className="container-form">
            <div className="card-form">
                <h1>404 — Página não encontrada</h1>
                <p className="link-rodape">
                    <Link to="/login">Voltar para o login</Link>
                </p>
            </div>
        </main>
    );
}