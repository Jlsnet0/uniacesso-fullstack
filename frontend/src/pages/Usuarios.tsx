import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { listarUsuarios, type Usuario } from "../services/api";
import { mascaraCpf } from "../utils/validacoes";

export default function Usuarios() {
    const navigate = useNavigate();
    const [usuarios, setUsuarios] = useState<Usuario[]>([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");

    useEffect(() => {
        const controle = new AbortController();

        listarUsuarios(controle.signal)
            .then(setUsuarios)
            .catch((e) => {
                if (e.name !== "AbortError") {
                    setErro(e.message);
                    if (!localStorage.getItem("token")) {
                        navigate("/login", { replace: true });
                    }
                }
            })
            .finally(() => setCarregando(false));

        return () => controle.abort();
    }, [navigate]);

    function handleSair() {
        localStorage.removeItem("token");
        navigate("/login", { replace: true });
    }

    return (
        <main className="container-form">
            <div className="card-form card-cadastro">
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >
                    <h1>Usuários Cadastrados</h1>
                    <button type="button" className="btn-primario" onClick={handleSair}>
                        Sair
                    </button>
                </div>

                {carregando && <p>Carregando...</p>}
                {erro && <p className="alerta-erro">{erro}</p>}

                {!carregando && !erro && (
                    <ul
                        style={{
                            listStyle: "none",
                            display: "flex",
                            flexDirection: "column",
                            gap: "12px",
                        }}
                    >
                        {usuarios.map((u) => (
                            <li
                                key={u.id}
                                style={{
                                    padding: "12px 14px",
                                    border: "1px solid #c9d5ec",
                                    borderRadius: "8px",
                                }}
                            >
                                <strong>{u.nome}</strong> — {u.email}
                                <div
                                    style={{
                                        fontSize: "0.85rem",
                                        color: "#475467",
                                        marginTop: "4px",
                                    }}
                                >
                                    CPF: {mascaraCpf(u.cpf)}
                                </div>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </main>
    );
}