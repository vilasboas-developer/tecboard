import './lista-suspensa.estilos.css'

export function ListaSuspensa({
  itens,
  placeholder = 'Selecione uma opção',
  ...rest
}) {
  return (
    <select className="lista-suspensa-form" defaultValue="" {...rest}>
      <option value="" disabled>
        {placeholder}
      </option>
      {itens.map(({ id, nome }) => (
        <option key={id} value={id}>
          {nome}
        </option>
      ))}
    </select>
  )
}
