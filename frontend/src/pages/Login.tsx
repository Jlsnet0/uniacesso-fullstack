import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import { validarEmail, validarSenha } from "../utils/validacoes";
import { login } from "../services/api";

type Erros = { email?: string; senha?: string };

export default function Login() {
    const navigate = useNavigate();
    const location = useLocation();
    const msgSucesso = (location.state as { msg?: string } | null)?.msg;

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");
    const [erros, setErros] = useState<Erros>({});
    const [tocado, setTocado] = useState({ email: false, senha: false });
    const [enviando, setEnviando] = useState(false);
    const [erroGeral, setErroGeral] = useState("");

    const formValido = !validarEmail(email) && !validarSenha(senha);

    function handleEmail(e: React.ChangeEvent<HTMLInputElement>) {
        const v = e.target.value;
        setEmail(v);
        setErros((prev) => ({ ...prev, email: validarEmail(v) }));
    }

    function handleSenha(e: React.ChangeEvent<HTMLInputElement>) {
        const v = e.target.value;
        setSenha(v);
        setErros((prev) => ({ ...prev, senha: validarSenha(v) }));
    }

    function marcar(campo: "email" | "senha") {
        setTocado((t) => ({ ...t, [campo]: true }));
        setErros((e) => ({
            ...e,
            [campo]: campo === "email" ? validarEmail(email) : validarSenha(senha),
        }));
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const novos = {
            email: validarEmail(email),
            senha: validarSenha(senha),
        };
        setErros(novos);
        setTocado({ email: true, senha: true });

        if (novos.email || novos.senha) return;

        setErroGeral("");
        setEnviando(true);
        try {
            const { token } = await login(email, senha);
            localStorage.setItem("token", token);
            navigate("/usuarios");
        } catch (err) {
            setErroGeral((err as Error).message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <div className="layout-login">
            <aside className="painel-marca">
                <h2>
                    Bem-vindo
                    <br />
                    de volta.
                </h2>
                <span>UniAcesso</span>
            </aside>

            <main className="container-form">
                <form className="card-form" onSubmit={handleSubmit} noValidate>
                    <h1>Entrar</h1>

                    {msgSucesso && <p className="alerta-sucesso">{msgSucesso}</p>}
                    {erroGeral && <p className="alerta-erro">{erroGeral}</p>}

                    <CampoTexto
                        label="E-mail"
                        name="email"
                        type="email"
                        value={email}
                        onChange={handleEmail}
                        onBlur={() => marcar("email")}
                        erro={tocado.email ? erros.email : undefined}
                    />

                    <CampoTexto
                        label="Senha"
                        name="senha"
                        type="password"
                        value={senha}
                        onChange={handleSenha}
                        onBlur={() => marcar("senha")}
                        erro={tocado.senha ? erros.senha : undefined}
                    />

                    <button
                        className="btn-primario"
                        type="submit"
                        disabled={!formValido || enviando}
                    >
                        {enviando ? "Entrando..." : "Entrar"}
                    </button>

                    <p className="link-rodape">
                        Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
                    </p>
                </form>
            </main>
        </div>
    );
}