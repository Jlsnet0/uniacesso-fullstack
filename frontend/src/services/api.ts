const API = import.meta.env.VITE_API_URL;

export interface NovoUsuario {
    nome: string;
    email: string;
    senha: string;
    cpf: string;
}

export interface Usuario {
    id: number;
    nome: string;
    email: string;
    cpf: string;
    criadoEm: string;
}

export async function login(email: string, senha: string){
    const res = await fetch(`${API}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha }),
        signal: AbortSignal.timeout(8000)
    });

    const dados = await res.json();
    if (!res.ok) {
        throw new Error(dados?.erro || "Erro ao entrar");
    }
    return dados as { token : string};
}

export async function cadastrar(usuario: NovoUsuario){
    const res = await fetch(`${API}/usuarios`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usuario),
        signal: AbortSignal.timeout(8000)
    });

    const dados = await res.json();
    if (!res.ok) {
        throw new Error(dados?.erro || "Erro ao cadastrar");
    }
    return dados as Usuario;
}

export async function listarUsuarios(signal?: AbortSignal){
    const token = localStorage.getItem("token");
    const res = await fetch(`${API}/usuarios`, {
        headers: { "Authorization": `Bearer ${token}` },
        signal
    });
    
    if(res.status === 401){
        localStorage.removeItem("token");
        throw new Error("Sessão expirada. Faça login novamente.");
    }

    const dados = await res.json();
    if (!res.ok) {
        throw new Error(dados?.erro || "Erro ao listar usuários");
    }
    return dados as Usuario[];
}