import './formulario-de-evento.estilos.css'

import { TituloFormulario } from '../TituloFormulario'
import { CampoFormulario } from '../CampoFormulario'
import { Label } from '../Label'
import { CampoEntrada } from '../CampoEntrada'
import { Botao } from '../Botao'
import { ListaSuspensa } from '../ListaSuspensa'

export function FormularioEvento({ temas, aoSubmeter }) {
  function onSubmitForm(formData) {
    const evento = {
      capa: formData.get('capa'),
      tema: temas.find((item) => item.id === Number(formData.get('tema'))),
      data: new Date(formData.get('dataEvento')),
      titulo: formData.get('nomeEvento'),
    }
    aoSubmeter(evento)
  }

  return (
    <form className="form-evento" action={onSubmitForm}>
      <TituloFormulario>Preencha para criar um evento:</TituloFormulario>

      <div className="campos">
        <CampoFormulario>
          <Label htmlFor="nomeEvento">Qual o nome do evento?</Label>
          <CampoEntrada
            type="text"
            name="nomeEvento"
            id="nomeEvento"
            placeholder="Summer dev hits"
            required
          />
        </CampoFormulario>
        <CampoFormulario>
          <Label htmlFor="capa">Qual o endereço da imagem de capa?</Label>
          <CampoEntrada
            type="text"
            name="capa"
            id="capa"
            placeholder="http://..."
            required
          />
        </CampoFormulario>
        <CampoFormulario>
          <Label htmlFor="dataEvento">Data do evento</Label>
          <CampoEntrada
            type="date"
            name="dataEvento"
            id="dataEvento"
            required
          />
        </CampoFormulario>
        <CampoFormulario>
          <Label htmlFor="tema">Tema do evento</Label>
          <ListaSuspensa name="tema" id="tema" itens={temas} required />
        </CampoFormulario>
      </div>

      <Botao>Criar evento</Botao>
    </form>
  )
}
