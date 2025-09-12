import createUserToken from "../helpers/create-user-token.js"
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

export const logarUsuario = async (req, res) => {
    const { email, senha } = req.body

    if(!email){
        res.status(400).json({mensagem: "Email não pode ser nulo"})
        return
    }

    if(!senha){
        res.status(400).json({mensagem: "Senha não pode ser nulo"})
        return
    }

    try {
        const usuario = await usuarioModel.findOne({
            where: {
                email
            }
        })

        if(!usuario){
            res.status(404).json({mensagem: "E-mail não encontrado"})
            return
        }

        const compararSenha = bcrypt.compareSync(senha, usuario.senha)
        if(!compararSenha){
            res.status(404).json({mensagem: "Senha incorreta"})
            return
        }

        await createUserToken(usuario, req, res)
    } catch (error) {
        console.log(error)
        res.status(500).json({mensagem: "Erro interno ao logar usuário"})
    }
}

export const atualizarUsuario = async (req, res) => {}