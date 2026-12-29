import { useState } from 'react';
import { services, team, money, waLink } from '../data/site';

export type Pick = { service: string; barber: string };
const pad = (n: number) => String(n).padStart(2, '0');

export function Booking({ pick, setPick }: { pick: Pick; setPick: (p: Pick) => void }) {
  const [f, set] = useState({ date: '', time: '', name: '', phone: '' });
  const [review, setReview] = useState(false);
  const now = new Date();
  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const day = f.date ? new Date(f.date + 'T12:00').getDay() : -1;
  const last = day === 6 ? 16 : 18;
  const times = Array.from({ length: last - 8 }, (_, i) => `${pad(i + 9)}:00`)
    .filter(t => f.date !== today || Number(t.slice(0, 2)) > now.getHours());
  const service = services.find(s => s.name === pick.service);
  const dateBR = f.date.split('-').reverse().join('/');
  const rows = [['Nome', f.name], ['Telefone', f.phone], ['Barbeiro', pick.barber], ['Serviço', pick.service], ['Data', dateBR], ['Horário', f.time], ['Valor', service ? money(service.price) : '']];
  const message = 'Olá! Gostaria de agendar um horário na Black Gold.\n\n' + rows.map(r => r.join(': ')).join('\n');
  const up = (k: keyof typeof f, v: string) => { set({ ...f, [k]: v, ...(k === 'date' ? { time: '' } : {}) }); setReview(false); };
  const choose = (p: Partial<Pick>) => { setPick({ ...pick, ...p }); setReview(false); };

  return <section id="agendar" className="wrap booking">
    <div><h2>Reserve sua cadeira</h2>
      <p>Demonstração: este pedido não confirma reserva. A barbearia responde pelo WhatsApp. Agenda com disponibilidade real e banco de dados entra na próxima etapa.</p></div>
    <form onSubmit={e => { e.preventDefault(); setReview(true); }}>
      <fieldset><legend>Barbeiro</legend>{team.map(b => <label key={b.name} className="chip"><input type="radio" name="b" required checked={pick.barber === b.name} onChange={() => choose({ barber: b.name })} /><span>{b.name}</span></label>)}</fieldset>
      <label>Serviço<select required value={pick.service} onChange={e => choose({ service: e.target.value })}><option value="">Escolha o serviço</option>{services.map(s => <option key={s.name} value={s.name}>{s.name} ({money(s.price)})</option>)}</select></label>
      <output>{service ? money(service.price) : 'Escolha um serviço para ver o valor'}</output>
      <div className="two">
        <label>Data<input type="date" required min={today} value={f.date} onChange={e => { e.target.setCustomValidity(new Date(e.target.value + 'T12:00').getDay() === 0 ? 'Domingo estamos fechados.' : ''); up('date', e.target.value); }} /></label>
        <label>Horário<select required value={f.time} disabled={!f.date || day === 0} onChange={e => up('time', e.target.value)}><option value="">{day === 0 ? 'Fechado aos domingos' : f.date && !times.length ? 'Sem horários hoje' : 'Escolha'}</option>{day !== 0 && times.map(t => <option key={t}>{t}</option>)}</select></label>
        <label>Nome<input required pattern=".*\S.*" autoComplete="name" value={f.name} onChange={e => up('name', e.target.value)} /></label>
        <label>Telefone<input required type="tel" autoComplete="tel" pattern="[0-9 \(\)+\-]{10,20}" title="Informe DDD e número" value={f.phone} onChange={e => up('phone', e.target.value)} /></label>
      </div>
      {!review ? <button className="btn">Revisar pedido</button> : <div className="review" aria-live="polite">
        <dl>{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <a className="btn" href={waLink(message)} target="_blank" rel="noopener noreferrer">Enviar pelo WhatsApp</a>
      </div>}
    </form>
  </section>;
}
