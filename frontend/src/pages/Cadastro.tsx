import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { CampoTexto } from "../components/CampoTexto";
import {
    cpfValido,
    mascaraCpf,
    somenteDigitos,
    validarEmail,
    validarNome,
    validarSenhaForte,
} from "../utils/validacoes";
import { cadastrar } from "../services/api";

type Campo = "nome" | "email" | "senha" | "cpf";

const vazio = { nome: "", email: "", senha: "", cpf: "" };

const regras: Record<Campo, (v: string) => string> = {
    nome: validarNome,
    email: validarEmail,
    senha: validarSenhaForte,
    cpf: (v) => (cpfValido(v) ? "" : "CPF inválido"),
};

export default function Cadastro() {
    const navigate = useNavigate();

    const [form, setForm] = useState(vazio);
    const [erros, setErros] = useState<Partial<Record<Campo, string>>>({});
    const [tocado, setTocado] = useState<Partial<Record<Campo, boolean>>>({});
    const [enviando, setEnviando] = useState(false);
    const [erroGeral, setErroGeral] = useState("");

    const formValido = (Object.keys(regras) as Campo[]).every(
        (c) => !regras[c](form[c])
    );

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        const name = e.target.name as Campo;
        const value = name === "cpf" ? mascaraCpf(e.target.value) : e.target.value;

        setForm((f) => ({ ...f, [name]: value }));
        setErros((er) => ({ ...er, [name]: regras[name](value) }));
    }

    function handleBlur(e: React.FocusEvent<HTMLInputElement>) {
        const name = e.target.name as Campo;
        setTocado((t) => ({ ...t, [name]: true }));
        setErros((er) => ({ ...er, [name]: regras[name](form[name]) }));
    }

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const novosErros: Partial<Record<Campo, string>> = {};
        const todosTocados: Partial<Record<Campo, boolean>> = {};
        let temErro = false;

        for (const campo of Object.keys(regras) as Campo[]) {
            const msg = regras[campo](form[campo]);
            novosErros[campo] = msg;
            todosTocados[campo] = true;
            if (msg) temErro = true;
        }

        setErros(novosErros);
        setTocado(todosTocados);
        if (temErro) return;

        setErroGeral("");
        setEnviando(true);
        try {
            await cadastrar({
                nome: form.nome.trim(),
                email: form.email.trim(),
                senha: form.senha,
                cpf: somenteDigitos(form.cpf),
            });
            navigate("/login", {
                state: { msg: "Conta criada com sucesso! Faça seu login." },
            });
        } catch (err) {
            setErroGeral((err as Error).message);
        } finally {
            setEnviando(false);
        }
    }

    return (
        <main className="container-form">
            <form
                className="card-form card-cadastro"
                onSubmit={handleSubmit}
                noValidate
            >
                <h1>Criar conta</h1>

                {erroGeral && <p className="alerta-erro">{erroGeral}</p>}

                <div className="grid-cadastro">
                    <CampoTexto
                        label="Nome completo"
                        name="nome"
                        value={form.nome}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        erro={tocado.nome ? erros.nome : undefined}
                    />

                    <CampoTexto
                        label="E-mail"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        erro={tocado.email ? erros.email : undefined}
                    />

                    <CampoTexto
                        label="CPF"
                        name="cpf"
                        inputMode="numeric"
                        value={form.cpf}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        erro={tocado.cpf ? erros.cpf : undefined}
                    />

                    <CampoTexto
                        label="Senha"
                        name="senha"
                        type="password"
                        value={form.senha}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        erro={tocado.senha ? erros.senha : undefined}
                    />
                </div>

                <button
                    className="btn-primario"
                    type="submit"
                    disabled={!formValido || enviando}
                >
                    {enviando ? "Cadastrando..." : "Cadastrar"}
                </button>

                <p className="link-rodape">
                    Já tem conta? <Link to="/login">Entrar</Link>
                </p>
            </form>
        </main>
    );
}