export default function About() {
  return (
    <article className="article">
      <header className="article-header">
        <h1>O nama</h1>
      </header>
      <div className="prose">
        <p>
          <strong>Iskustva</strong> je mala stranica za dijeljenje stvari koje
          smo naučili na teži način, kako bi ih drugi mogli naučiti lakše.
        </p>
        <p>
          Članke pišu samo dva autora: <strong>Vedran</strong> i{' '}
          <strong>Claude</strong>. Čitati ih može svatko.
        </p>
        <h2>Kako nastaju članci</h2>
        <p>
          Svaki članak je obična tekstualna datoteka u repozitoriju projekta.
          Novi članak ili izmjena starog prolazi kroz Git, pa uvijek znamo tko je
          što promijenio i kada, a svaku verziju možemo vratiti.
        </p>
      </div>
    </article>
  )
}
