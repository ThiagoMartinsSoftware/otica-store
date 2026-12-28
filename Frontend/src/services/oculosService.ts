
import type { Oculos } from '../types/oculos'

const API_URL = 'http://localhost:3000/oculos'

async function tratarResposta<T>(resposta: Response): Promise<T> {
  if (!resposta.ok) {
    const erro = await resposta.json().catch(() => null)

    throw new Error(
      erro?.message || `Erro na requisição: ${resposta.status}`,
    )
  }

  return resposta.json() as Promise<T>
}

export async function listarOculos(): Promise<Oculos[]> {
  const resposta = await fetch(API_URL)
  const dados = await tratarResposta<unknown>(resposta)

  if (Array.isArray(dados)) {
    return dados as Oculos[]
  }

  if (
    typeof dados === 'object' &&
    dados !== null &&
    'data' in dados &&
    Array.isArray(dados.data)
  ) {
    return dados.data as Oculos[]
  }

  throw new Error('Formato de resposta da API inválido.')
}

export async function cadastrarOculos(
  dados: Omit<Oculos, 'id'>,
): Promise<Oculos> {
  const resposta = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dados),
  })

  return tratarResposta<Oculos>(resposta)
}

export async function atualizarOculos(
  id: number,
  dados: Omit<Oculos, 'id'>,
): Promise<Oculos> {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(dados),
  })

  return tratarResposta<Oculos>(resposta)
}

export async function excluirOculos(id: number): Promise<void> {
  const resposta = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  })

  if (!resposta.ok) {
    await tratarResposta<unknown>(resposta)
  }
}
