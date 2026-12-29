import { useState } from 'react';
import { services, team, hours, photos, contact, money, waLink } from './data/site';
import { Photo } from './components/Photo';
import { Booking, type Pick } from './sections/Booking';

const links = [['casa', 'A casa'], ['servicos', 'Serviços'], ['equipe', 'Equipe'], ['contato', 'Contato']];
const hello = waLink('Olá! Vim pelo site da Black Gold.');

export default function App() {
  const [open, setOpen] = useState(false);
  const [pick, setPick] = useState<Pick>({ service: '', barber: '' });
  const [insta, setInsta] = useState(false);
  const go = (p: Partial<Pick>) => { setPick({ ...pick, ...p }); document.getElementById('agendar')?.scrollIntoView(); };
  return <>
    <header><a href="#inicio" className="logo">BG.</a>
      <button className="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>{open ? 'Fechar' : 'Menu'}</button>
      <nav id="nav" className={open ? 'open' : ''}>{links.map(([id, t]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t}</a>)}<a className="btn" href="#agendar" onClick={() => setOpen(false)}>Agendar</a></nav>
    </header>
    <main>
      <section id="inicio" className="wrap hero">
        <div><p className="brand">Black Gold Barber Club, desde 2018</p>
          <h1>Mais que um corte. Uma experiência.</h1>
          <p>Tradição, precisão e elegância em cada detalhe.</p>
          <div className="actions"><a className="btn" href="#agendar">Agendar horário</a><a className="btn ghost" href="#servicos">Ver serviços</a></div></div>
        <Photo className="mirror" src={photos.hero} label="corte masculino em andamento" />
      </section>
      <section id="casa" className="wrap">
        <h2>A casa</h2><p className="lead">Três cadeiras, três barbeiros e atenção ao que fica nos detalhes: o contorno, o acabamento e a conversa sem pressa.</p>
        <div className="mosaic"><Photo src={photos.ambiente} label="ambiente da barbearia" /><Photo src={photos.detalhe} label="bancada e ferramentas" /></div>
        <ul className="values"><li><h3>Hora marcada</h3><p>Você escolhe o profissional e o horário que prefere.</p></li><li><h3>Preço à vista</h3><p>Os valores aparecem antes de você pedir o horário.</p></li><li><h3>Acabamento</h3><p>Cada serviço termina com conferência no espelho.</p></li></ul>
        <h2>Galeria de cortes</h2>
        <div className="gallery">{['degradê', 'corte tradicional', 'barba'].map((l, i) => <Photo key={l} src={photos.cortes[i]} label={l} />)}</div>
      </section>
      <section id="servicos" className="wrap"><h2>Serviços</h2>
        <ul className="prices">{services.map(s => <li key={s.name}><button onClick={() => go({ service: s.name })}><span><b>{s.name}</b><small>{s.note}</small></span><i /><strong>{money(s.price)}</strong><em>Agendar</em></button></li>)}</ul>
      </section>
      <section id="equipe" className="wrap"><h2>Quem cuida de você</h2>
        <div className="team">{team.map(b => <article key={b.name}><Photo src={b.photo} label={b.name} /><h3>{b.name}</h3><p>{b.skill}</p><small>{b.bio}</small><button className="btn ghost" onClick={() => go({ barber: b.name })}>Agendar com este barbeiro</button></article>)}</div>
      </section>
      <Booking pick={pick} setPick={setPick} />
      <section id="contato" className="wrap contact">
        <div><h2>Visite a Black Gold</h2><p>{contact.address || 'Endereço a informar'}</p>
          <dl>{hours.map(([d, h]) => <div key={d}><dt>{d}</dt><dd>{h}</dd></div>)}</dl><small>Horários demonstrativos.</small>
          <div className="actions"><a className="btn" href={hello} target="_blank" rel="noopener noreferrer">Falar no WhatsApp</a>
            {contact.instagram ? <a className="btn ghost" href={`https://instagram.com/${contact.instagram}`} target="_blank" rel="noopener noreferrer">Instagram</a> : <button className="btn ghost" onClick={() => setInsta(true)}>Instagram</button>}</div>
          <p role="status">{insta && 'O perfil do Instagram será ligado quando a barbearia informar o usuário.'}</p></div>
        {contact.address ? <a className="map" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(contact.address)}`} target="_blank" rel="noopener noreferrer">Abrir no mapa</a> : <div className="map">Mapa disponível após o envio do endereço</div>}
      </section>
    </main>
    <footer><span className="logo">BLACK GOLD</span><p>Elegância em cada detalhe.</p></footer>
    <a className="float" href={hello} target="_blank" rel="noopener noreferrer">WhatsApp</a>
  </>;
}
