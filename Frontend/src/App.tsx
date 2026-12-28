
import { useEffect, useState } from 'react'

import Header from './components/Header'
import OculosForm from './components/OculosForm'
import OculosTable from './components/OculosTable'

import {
  listarOculos,
  cadastrarOculos,
  atualizarOculos,
  excluirOculos,
} from './services/oculosService'

import type { Oculos, OculosFormData } from './types/oculos'

import './App.css'

function App() {
  const [oculos, setOculos] = useState<Oculos[]>([])
  const [produtoEditando, setProdutoEditando] = useState<Oculos | null>(null)

  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')

  async function carregarOculos() {
    try {
      setCarregando(true)
      setErro('')

      const dados = await listarOculos()

      setOculos(dados)
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao carregar produtos.',
      )
    } finally {
      setCarregando(false)
    }
  }

  useEffect(() => {
    carregarOculos()
  }, [])

  async function salvarOculos(dados: OculosFormData) {
    try {
      setErro('')
      setMensagem('')

      const produto = {
        nome: dados.nome.trim(),
        marca: dados.marca.trim(),
        preco: Number(dados.preco),
      }

      if (produtoEditando) {
        await atualizarOculos(produtoEditando.id, produto)
        setMensagem('Produto atualizado com sucesso!')
      } else {
        await cadastrarOculos(produto)
        setMensagem('Produto cadastrado com sucesso!')
      }

      setProdutoEditando(null)

      await carregarOculos()
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao salvar produto.',
      )
    }
  }

  function editarOculos(produto: Oculos) {
    setProdutoEditando(produto)
    setErro('')
    setMensagem('')
  }

  async function removerOculos(id: number) {
    const confirmar = window.confirm(
      'Tem certeza que deseja excluir este produto?',
    )

    if (!confirmar) return

    try {
      setErro('')
      setMensagem('')

      await excluirOculos(id)

      if (produtoEditando?.id === id) {
        setProdutoEditando(null)
      }

      setMensagem('Produto excluído com sucesso!')

      await carregarOculos()
    } catch (error) {
      setErro(
        error instanceof Error
          ? error.message
          : 'Erro ao excluir produto.',
      )
    }
  }

  function cancelarEdicao() {
    setProdutoEditando(null)
  }

  return (
    <div className="app">
      <Header />

      <main className="container">
        <section className="page-heading">
          <div>
            <h2>Gerenciamento de óculos</h2>
            <p>
              Cadastre, consulte, edite e exclua produtos.
            </p>
          </div>

          <div className="total-card">
            <span>Total de produtos</span>
            <strong>{oculos.length}</strong>
          </div>
        </section>

        {erro && (
          <p className="error-message" role="alert">
            {erro}
          </p>
        )}

        {mensagem && (
          <p className="success-message" role="status">
            {mensagem}
          </p>
        )}

        <section className="content-grid">
          <OculosForm
            produtoEditando={produtoEditando}
            onSalvar={salvarOculos}
            onCancelar={cancelarEdicao}
          />

          <OculosTable
            oculos={oculos}
            carregando={carregando}
            onEditar={editarOculos}
            onExcluir={removerOculos}
            onAtualizar={carregarOculos}
          />
        </section>
      </main>
    </div>
  )
}

export default App
