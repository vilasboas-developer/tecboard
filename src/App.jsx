import './App.css'
import { Banner } from './components/Banner'
import { FormularioEvento } from './components/FormularioEvento'
import { Tema } from './components/Tema'
import { CardEvento } from './components/CardEvento'
import { useState } from 'react'

// no react, componentes são FUNÇÕES

function App() {
  const temas = [
    {
      id: 1,
      nome: 'front-end',
    },
    {
      id: 2,
      nome: 'back-end',
    },
    {
      id: 3,
      nome: 'devops',
    },
    {
      id: 4,
      nome: 'inteligencia-artificial',
    },
    {
      id: 5,
      nome: 'data-science',
    },
    {
      id: 6,
      nome: 'cloud',
    },
  ]

  const [eventos, setEventos] = useState([
    {
      capa: '/modelo-card.jpg',
      tema: temas[0],
      data: new Date(),
      titulo: 'Mulheres no Front',
    },
  ])

  function adicionarEvento(evento) {
    setEventos([...eventos, evento])
  }

  return (
    <main>
      <header>
        <img src="/logo.png" alt="#" />
      </header>
      <Banner />
      <FormularioEvento temas={temas} aoSubmeter={adicionarEvento} />
      <section className="container">
        {temas.map(({ id, nome }) => {
          const eventosDoTema = eventos.filter(({ tema }) => tema.id === id)

          return (
            eventosDoTema.length > 0 && (
              <section className="container-tema" key={id}>
                <Tema tema={nome} />
                <div className="eventos">
                  {eventosDoTema.map((evento, index) => (
                    <CardEvento key={index} evento={evento} />
                  ))}
                </div>
              </section>
            )
          )
        })}
      </section>

      {/* <section>
        <Tema tema={temas[0]} />
      </section>
      <section>
        <Tema tema={temas[1]} />
      </section>
      <section>
        <Tema tema={temas[2]} />
      </section>
      <section>
        <Tema tema={temas[3]} />
      </section>
      <section>
        <Tema tema={temas[4]} />
      </section>
      <section>
        <Tema tema={temas[5]} />
      </section> */}
    </main>
  )
}

export default App
