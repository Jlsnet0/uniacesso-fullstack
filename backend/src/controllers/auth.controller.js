import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import repo from '../repositories/usuario.repository.js';

export async function login(req, res) {
    const { email, senha} = req.body ?? {};

    if(!email || !senha) {
        return res.status(400).json({ erro: 'Campos obrigatórios não preenchidos' });
    }

    const usuario = await repo.buscarPorEmail(email);
    if (!usuario || !(await bcrypt.compare(senha, usuario.senhaHash))) {
        return res.status(401).json({ erro: 'Credenciais inválidas' });
    }

    const token = jwt.sign(
        { sub: usuario.id, email: usuario.email },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
    );
    return res.status(200).json({ token });
}