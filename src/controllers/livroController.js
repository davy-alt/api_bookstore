import { autorModel, livroModel } from "../models/associations.js";

import path from "node:path"
import { fileURLToPath } from "node:url"
import { existsSync, unlinkSync } from "node:fs"

import { identificarDiretorioImagem } from "../helpers/localizacaoDeDiretorio.js";

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const cadastrarLivro = async (request, response) => {
  const {
    titulo,
    isbn,
    descricao,
    ano_publicacao,
    genero,
    quantidade_total,
    quantidade_disponivel,
    autores
  } = request.body;

  if (!titulo) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo titulo não pode ser nulo"
    })
    return
  }

  if (!isbn) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo isbn não pode ser nulo"
    })
    return
  }

  if (!descricao) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo descrição não pode ser nulo"
    })
    return
  }

  if (!ano_publicacao) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo ano_publicacao não pode ser nulo"
    })
    return
  }

  if (!genero) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo genero não pode ser nulo"
    })
    return
  }

  if (!quantidade_total) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo quantidade_total não pode ser nulo"
    })
    return
  }

  if (!quantidade_disponivel) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo quantidade_disponivel não pode ser nulo"
    })
    return
  }

  if (!Array.isArray(autores) || autores.length === 0) {
    response.status(400).json({
      erro: 'Campo inválido',
      mensagem: "Campo autores não pode ser nulo e deve conter pelo menos 1 autor"
    })
    return
  }
  console.log('autores  ===> ', autores)
  try {
    //encontrar os autores na tabela autor pelo array de ID recebidos
    const autoresEncontrados = await autorModel.findAll({
      where: {
        id: autores
      }
    })
    console.log(autoresEncontrados)
    //validar se encontror autores
    if (autoresEncontrados.length !== autores.length) {
      response.status(404).json({
        erro: "Id inválido",
        mensagem: "Um ou mais ID de autores são inválidos ou não existe"
      })
      return
    }

    //inserir autores na tabela de livros
    const livro = await livroModel.create({
      titulo,
      isbn,
      descricao,
      ano_publicacao,
      genero,
      quantidade_total,
      quantidade_disponivel
    })
    await livro.addAutores(autores)
    // response.status(201).json({mensagem: "Livro cadastrado"})

    //livro com autores
    const livrosComAutores = await livroModel.findByPk(livro.id, {
      attributes: { exclude: ["created_At", "updated_At"] },
      include: {
        model: autorModel,
        attributes: { exclude: ["created_At", "updated_At"] },
        through: { attributes: [] }
      }
    })
    response.status(201).json({ mensagem: "Livro cadastrado", livrosComAutores })
  } catch (error) {
    console.log(error)
    response.status(500).json({ mensagem: "Erro interno ao cadastrar livro" })
  }
};

export const listarTodosLivros = async (request, response) => {

  const page = parseInt(request.query.page) || 1;
  const limit = parseInt(request.query.limit) || 10;
  const offset = (page - 1) * limit;

  //limit : controla a quantidade de informação pro cliente
  // offset: limita os elementos que serao mostrado nas paginas

  try {

    const livros = await livroModel.findAndCountAll({
      include: {
        model: autorModel,
        through: { attributes: [] }
      },
      offset,
      limit
    })

    console.log(livros.count)
    console.log(livros.rows)

    const livrosFormatados = livros.rows.map((livro) => {
      return {
        id: livro.id,
        titulo: livro.id,
        isbn: livro.isbn,
        descricao: livro.descricao,
        ano_publicacao: livro.ano_publicacao,
        genero: livro.genero,
        quantidade_total: livro.quantidade_total,
        quantidade_disponivel: livro.quantidade_disponivel,
        autor: livro.autores.map((autor) => ({
          id: autor.id,
          nome: autor.nome
        }))
      }
    })
    console.log(livros.count)
    console.log(livros.rows)
    //math.cell sempre arredonda pro maior numero, ex 2,5 = 3
    const totalDePaginas = Math.ceil(livros.count / limit)
    response.status(200).json({
      totalLivros: livros.count,
      totalpaginas: totalDePaginas,
      paginaAtual: page,
      livrosPorPagina: limit,
      livros: livrosFormatados
    })
  } catch (error) {
    console.log(error)
    response.status(500).json({ mensagem: "Erro ao buscar livros" })
  }
}

export const buscarLivro = async (request, response) => {
  const { id } = request.params;

  if (!id) {
    response.status(400).json({
      erro: "Parâmetro ID incorreto",
      mensagem: "O id não pode ser nulo",
    });
    return;
  }

  try {
    const livro = await livroModel.findByPk(id);

    if (!livro) {
      response.status(200).json({ mensagem: "livro não existe" })
      return
    }

    response.status(200).json(livro)
  } catch (error) {
    console.log(error)
    response.status(500).json({ mensagem: "Erro interno ao buscar livro" })
  }
}

export const atualizarLivro = async (request, response) => {
  const { id } = request.params;
  const {
    titulo,
    isbn,
    descricao,
    ano_publicacao,
    genero,
    quantidade_total,
    quantidade_disponivel,

  } = request.body;

  try {
    const livroSelecionado = await livroModel.findOne({
      where: { id },
    });

    if (!livroSelecionado) {
      response.status(404).json({ mensagem: "Livro não encontrado" })
      return
    }

    if (titulo !== undefined) {
      livroSelecionado.titulo = titulo
    }
    if (isbn !== undefined) {
      livroSelecionado.isbn = isbn
    }
    if (descricao !== undefined) {
      livroSelecionado.descricao = descricao
    }
    if (ano_publicacao !== undefined) {
      livroSelecionado.ano_publicacao = ano_publicacao
    }
    if (genero !== undefined) {
      livroSelecionado.genero = genero
    }
    if (quantidade_total !== undefined) {
      livroSelecionado.quantidade_total = quantidade_total
    }
    if (quantidade_disponivel !== undefined) {
      livroSelecionado.quantidade_disponivel = quantidade_disponivel
    }

    await livroSelecionado.save()
    response.status(200).json({ mensagem: "Livro atualizado com sucesso", livro })
  } catch (error) {
    console.log(error)
    response.status(500).json({ mensagem: "Erro interno ao atualizar um livro" })
  }

}

export const deletarLivro = async (request, response) => {

  const { id } = request.params;

  if (!id) {
    response.status(400).json({
      erro: "Parâmetro ID incorreto",
      mensagem: "O id não pode ser nulo",
    });
    return;
  }

  try {

    const deletarLivro = await livroModel.destroy({
      where: { id }
    })

    if (deletarLivro === 0) {
      response.status(404).json({ mensagem: "Livro não encontrado" })
      return
    }

    response.status(204).send()

  } catch (error) {
    console.log(error)
    response.status(500).json({ mensagem: " Erro interno ao deletar um livro" })
  }
}

export const cadastrarCapaLivro = async (req, res) => {
  const { id } = req.params;
  const { filename, path: caminho } = req.file;
  
  if (!id) {
    res.status(400).json({ mensagem: "O Id é obrigatório" });
    return;
  }

  try {
    const livro = await livroModel.findByPk(id);

    if (!livro) {
      res.status(404).json({ mensagem: "Livro não existe" });
      return;
    }

    const caminhoImagem = identificarDiretorioImagem(livro.imagem_capa)

    console.log(caminhoImagem)
    
    if(livro.imagem_capa !== "fileName"){
      unlinkSync(caminhoImagem)
    }

    livro.imagem_capa = filename;
    livro.imagem_url = caminho;

    await livro.save();

    res.status(200).json({ mensagem: "Capa cadastrada", livro });
  } catch (error) {
    console.log(error);
    res.status(500).json({ mensagem: "Erro interno ao cadastrar capa" });
  }
};

export const buscarImagemCapa = async (req, res) => {
  const { filename } = req.params

  if (!filename) {
    res.status(400).json({ mensagem: "Parâmetro filename é obrigatório" })
    return
  }

  try {
    const livro = await livroModel.findOne({
      where: {
        imagem_capa: filename
      }
    })

    if (!livro) {
      res.status(404).json({ mensagem: "Livro não encontrado" })
      return
    }

    const caminhoImagem = path.join(__dirname, "../../public/livro", filename)

    res.status(200).sendFile(caminhoImagem)
  } catch (error) {
    console.log(error)
    res.status(500).json({mensagem: "Erro interno ao buscar capa do livro"})
  }
}

export const deletarImagemCapa = async (req, res) => {
  const { id } = req.params

  if(!id){
    res.status(400).json({mensagem: "O ID é obrigatório"})
    return
  }

  try {
    const livro = await livroModel.findByPk(id)

    if(!livro){
      res.status(404).json({mensagem: "Livro não encontrado"})
      return
    }

    if(livro.imagem_capa === "fileName"){
      res.status(400).json({mensagem: "Esse livro não possui capa"})
      return
    }

    const caminhoImagem = identificarDiretorioImagem(livro.imagem_capa)

    if(existsSync(caminhoImagem)){
      unlinkSync(caminhoImagem)
    }

    if(!existsSync(caminhoImagem)){
      res.status(404).json({mensagem: "Esse livro não possui uma capa"})
    }

    livro.imagem_capa = "filename"
    livro.imagem_url = "caminhoDaImagem"

    await livro.save()

    console.log(livro.imagem_capa)

    res.status(200).json({mensagem: "Capa do livro removida"})

  } catch (error) {
    console.log(error)
    res.status(500).json({mensagem: "Erro interno ao deletar capa do livro"})
  }
}