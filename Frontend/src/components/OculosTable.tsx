
import type { Oculos } from '../types/oculos'

interface OculosTableProps {
  oculos: Oculos[]
  carregando: boolean
  onEditar: (produto: Oculos) => void
  onExcluir: (id: number) => void
  onAtualizar: () => void
}

function OculosTable({
  oculos,
  carregando,
  onEditar,
  onExcluir,
  onAtualizar,
}: OculosTableProps) {
  return (
    <div className="products-card">
      <div className="products-heading">
        <h3>Produtos cadastrados</h3>

        <button
          type="button"
          className="refresh-button"
          onClick={onAtualizar}
          disabled={carregando}
        >
          Atualizar
        </button>
      </div>

      {carregando ? (
        <p className="empty-message">Carregando produtos...</p>
      ) : oculos.length === 0 ? (
        <p className="empty-message">
          Nenhum produto cadastrado.
        </p>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Produto</th>
                <th>Marca</th>
                <th>Preço</th>
                <th>Ações</th>
              </tr>
            </thead>

            <tbody>
              {oculos.map((item) => (
                <tr key={item.id}>
                  <td>{item.nome}</td>
                  <td>{item.marca}</td>
                  <td>
                    {Number(item.preco).toLocaleString('pt-BR', {
                      style: 'currency',
                      currency: 'BRL',
                    })}
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        type="button"
                        className="edit-button"
                        onClick={() => onEditar(item)}
                      >
                        Editar
                      </button>

                      <button
                        type="button"
                        className="delete-button"
                        onClick={() => onExcluir(item.id)}
                      >
                        Excluir
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default OculosTable
