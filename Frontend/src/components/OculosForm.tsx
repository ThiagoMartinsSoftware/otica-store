
import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'

import type { Oculos, OculosFormData } from '../types/oculos'

interface OculosFormProps {
  produtoEditando: Oculos | null
  onSalvar: (dados: OculosFormData) => Promise<void>
  onCancelar: () => void
}

function OculosForm({
  produtoEditando,
  onSalvar,
  onCancelar,
}: OculosFormProps) {
  const [formulario, setFormulario] = useState<OculosFormData>({
    nome: '',
    preco: '',
    marca: '',
  })

  useEffect(() => {
    if (produtoEditando) {
      setFormulario({
        nome: produtoEditando.nome,
        preco: String(produtoEditando.preco),
        marca: produtoEditando.marca,
      })
    } else {
      setFormulario({
        nome: '',
        preco: '',
        marca: '',
      })
    }
  }, [produtoEditando])

  function atualizarCampo(
    campo: keyof OculosFormData,
    valor: string,
  ) {
    setFormulario((anterior) => ({
      ...anterior,
      [campo]: valor,
    }))
  }

  async function enviarFormulario(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    if (
      !formulario.nome.trim() ||
      !formulario.marca.trim() ||
      !formulario.preco ||
      !Number.isFinite(Number(formulario.preco)) ||
      Number(formulario.preco) <= 0
    ) {
      return
    }

    await onSalvar(formulario)
  }

  return (
    <div className="form-card">
      <h3>
        {produtoEditando ? 'Editar produto' : 'Cadastrar produto'}
      </h3>

      <form onSubmit={enviarFormulario}>
        <div className="form-group">
          <label htmlFor="nome">Nome do produto</label>
          <input
            id="nome"
            type="text"
            placeholder="Ex: Óculos de sol"
            value={formulario.nome}
            onChange={(event) =>
              atualizarCampo('nome', event.target.value)
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="marca">Marca</label>
          <input
            id="marca"
            type="text"
            placeholder="Ex: Ray-Ban"
            value={formulario.marca}
            onChange={(event) =>
              atualizarCampo('marca', event.target.value)
            }
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="preco">Preço (R$)</label>
          <input
            id="preco"
            type="number"
            min="0.01"
            step="0.01"
            placeholder="Ex: 199.90"
            value={formulario.preco}
            onChange={(event) =>
              atualizarCampo('preco', event.target.value)
            }
            required
          />
        </div>

        <button type="submit" className="primary-button">
          {produtoEditando ? 'Salvar alterações' : 'Cadastrar produto'}
        </button>

        {produtoEditando && (
          <button
            type="button"
            className="secondary-button"
            onClick={onCancelar}
          >
            Cancelar edição
          </button>
        )}
      </form>
    </div>
  )
}

export default OculosForm
