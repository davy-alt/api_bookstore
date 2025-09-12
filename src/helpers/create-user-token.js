import jwt from "jsonwebtoken"

const senhaToken = "SENHASUPERSEGURA"

const createUserToken = async (usuario, req, res) => {
    const token = jwt.sign(
        {
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.nome,
            papel: usuario.papel
        },
        senhaToken,
        {
            expiresIn: "12h"
        }
    )
    res.status(200).json({
        mensagem: "Você está logado",
        token,
        usuarioId: usuario.id
    })
}

export default createUserToken;