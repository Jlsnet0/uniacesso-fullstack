import pool from "../database/connection.js";
import Usuario from "../models/usuario.model.js";

export default {
    async listar() {
        const [rows] = await pool.execute("SELECT * FROM usuarios");
        return rows.map(Usuario.fromRow);
    },

    async buscarPorId(id) {
        const [rows] = await pool.execute("SELECT * FROM usuarios WHERE id = ?", [id]);
        return rows[0] ? Usuario.fromRow(rows[0]) : null;
    },

    async buscarPorEmail(email) {
        const [rows] = await pool.execute("SELECT * FROM usuarios WHERE email = ?", [email]);
        return rows[0] ? Usuario.fromRow(rows[0]) : null;
    },

    async criar({ nome, email, senhaHash, cpf }) {
        const [result] = await pool.execute(
            "INSERT INTO usuarios (nome, email, senha_hash, cpf) VALUES (?, ?, ?, ?)",
            [nome, email, senhaHash, cpf]
        );
        return this.buscarPorId(result.insertId);
    },

    async atualizar(id, { nome, email, senhaHash, cpf }) {
        const usuario = await this.buscarPorId(id);
        if (!usuario) return null;

        const novoNome = nome ?? usuario.nome;
        const novoEmail = email ?? usuario.email;
        const novaSenhaHash = senhaHash ?? usuario.senhaHash;
        const novoCpf = cpf ?? usuario.cpf;

        await pool.execute(
            "UPDATE usuarios SET nome = ?, email = ?, senha_hash = ?, cpf = ? WHERE id = ?",
            [novoNome, novoEmail, novaSenhaHash, novoCpf, id]
        );

        return this.buscarPorId(id);
    },

    async remover(id) {
        const [result] = await pool.execute("DELETE FROM usuarios WHERE id = ?", [id]);
        return result.affectedRows > 0;
    },
};