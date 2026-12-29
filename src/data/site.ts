// Troque aqui os dados provisórios. photo: URL ou import de imagem; vazio mostra o espaço reservado.
export const contact = { whatsapp: '', instagram: '', address: '' }; // whatsapp: 55 + DDD + número
export const photos = { hero: '', ambiente: '', detalhe: '', cortes: ['', '', ''] };
export const services = [
  { name: 'Corte tradicional', price: 40, note: 'Tesoura e máquina, com acabamento.' },
  { name: 'Degradê', price: 45, note: 'Transição gradual nas laterais e nuca.' },
  { name: 'Barba', price: 30, note: 'Desenho e alinhamento.' },
  { name: 'Corte + barba', price: 65, note: 'Os dois cuidados na mesma visita.' },
];
export const team = [1, 2, 3].map(n => ({ name: `Barbeiro ${n} (exemplo)`, skill: ['Cortes clássicos', 'Degradê', 'Barba'][n - 1], bio: 'Apresentação provisória, a ser escrita com o profissional.', photo: '' }));
export const hours = [['Segunda a sexta', '9h às 19h'], ['Sábado', '9h às 17h'], ['Domingo', 'Fechado']];
export const money = (v: number) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const waLink = (text: string) => `https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(text)}`;
