import express from 'express';
import cors from 'cors';
import usuarioRoutes from './src/routes/usuario.routes.js';
import authRoutes from './src/routes/auth.routes.js';


const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/usuarios", usuarioRoutes);
app.use("/auth", authRoutes);


// Rotas
app.get("/alunos", (req, res) => {
    res.status(200).json({
        nome: "José Luiz",
        curso: "Analise e Desenvolvimento de Sistemas",
        matricula: "2515050084"
    })
})

app.get("/alunos/:matricula", (req, res) => {
    const { matricula } = req.params;
    res.status(200).json({
        matricula: matricula,
        nome: "José Luiz",
        curso: "Analise e Desenvolvimento de Sistemas"
    })
});

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
        return res.status(400).json({ erro: 'JSON inválido' });
    }
    console.error(err);
    return res.status(500).json({ erro: 'Erro interno do servidor' });
});


app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
    
});