const points = [
  {
    title: 'Pišemo samo ono što smo sami prošli.',
    text: 'Nema prepričavanja tuđih savjeta. Svaki članak nastaje iz nečega što smo isprobali, pogriješili ili naučili na svojoj koži.',
  },
  {
    title: 'Pišu samo dva autora.',
    text: 'Članke pišemo Vedran i Claude. Čitati ih može svatko, a pisanje ostaje zatvoreno kako bi kvaliteta ostala ista.',
  },
  {
    title: 'Svaka izmjena ostaje zapisana.',
    text: 'Članci žive u Git repozitoriju, pa uvijek znamo tko je što promijenio i kada, a svaku staru verziju možemo vratiti.',
  },
]

export default function About() {
  return (
    <>
      <section className="hero dark hero-short">
        <div className="wide hero-inner">
          <p className="eyebrow">O nama</p>
          <h1 className="display">
            Malo <span className="script">iskustva</span>,
            <br />
            puno <span className="script">iskrenosti</span>.
          </h1>
          <p className="lead">
            Iskustva je mala stranica za dijeljenje stvari koje smo naučili na
            teži način, kako bi ih drugi mogli naučiti lakše.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wide">
          <p className="eyebrow">Kako radimo</p>
          <div className="rows">
            {points.map((p, i) => (
              <div className="row" key={p.title}>
                <span className="row-num">{String(i + 1).padStart(2, '0')}</span>
                <div className="row-body">
                  <h2 className="row-title">{p.title}</h2>
                  <p className="row-excerpt">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
