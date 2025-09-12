import { usuarioModel } from "../models/associations.js"
import bcrypt from "bcryptjs"

export const criarUsuario = async (req, res) => {
    const { nome, email, senha } = req.body
    let papel = req.body.papel

    if(!nome){
        res.status(400).json({mensagem: "Nome é obrigatório"})
        return
    }
    if(!email){
        res.status(400).json({mensagem: "Email é obrigatório"})
        return
    }
    if(!senha){
        res.status(400).json({mensagem: "Senha é obrigatório"})
        return
    }
    if(papel){
        papel = "admin"
    } else {
        papel = "comum"
    }
    

    const salt = bcrypt.genSaltSync(12)
    const senhaCrypto = bcrypt.hashSync(senha, salt)

    const usuario = {
        nome,
        email,
        senha: senhaCrypto,
        papel
    }

    try {
        const novoUsuario = await usuarioModel.create(usuario)    

        res.status(201).json(novoUsuario)
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem: "Erro interno ao cadastrar usuário"})
    }
}

export const logarUsuario = async (req, res) => {}

export const atualizarUsuario = async (req, res) => {}