// Fotos de uso livre mostradas na busca de imagens da Jornada 2, com o nome de quem fez, a licença e a fonte.
// Para trocar uma foto, guarde o arquivo em imagens/busca e escreva aqui quem a fez e como ela pode ser usada.
export const FOTOS = {
  capivara: { arquivo: 'imagens/busca/capivara.webp', titulo: 'Serra da Capivara, Piauí, Brasil', autor: 'Vitor 1234', licenca: 'CC BY-SA 3.0', fonte: 'Wikimedia Commons' },
  lascaux: { arquivo: 'imagens/busca/lascaux.webp', titulo: 'Gruta de Lascaux, França', autor: 'Prof saxx', licenca: 'CC BY-SA 3.0', fonte: 'Wikimedia Commons' },
  maos: { arquivo: 'imagens/busca/maos.webp', titulo: 'Caverna das Mãos, Argentina', autor: 'Mariano', licenca: 'CC BY-SA 3.0', fonte: 'Wikimedia Commons' },
  quadro: { arquivo: 'imagens/busca/quadro.webp', titulo: 'A noite estrelada, 1889', autor: 'Vincent van Gogh', licenca: 'domínio público', fonte: 'Wikimedia Commons' }
};
// Os lugares de verdade, como são hoje: as quatro regiões da Jornada 1 e as paradas da rota da Jornada 3.
// O nome de quem fotografou e a licença aparecem embaixo de cada foto e no mapa que a dupla salva.
// "foco" é a altura da foto que fica à vista quando o quadro é baixinho (0% é o alto).
const lugar = (id, titulo, autor, licenca, foco = '40%') => ({ arquivo: `imagens/lugares/${id}.webp`, titulo, autor, licenca, foco, fonte: 'Wikimedia Commons' });
export const LUGARES = {
  rift: lugar('rift', 'Vale do Rift, Quênia', 'Ninara', 'CC BY 2.0', '8%'),
  nilo: lugar('nilo', 'Rio Nilo em Assuã, Egito', 'Marc Ryckaert', 'CC BY-SA 4.0', '20%'),
  saara: lugar('saara', 'Dunas do Saara, Argélia', 'Camille Gillet', 'CC BY-SA 4.0', '22%'),
  costa: lugar('costa', 'Costa de Robberg, África do Sul', 'Ossewa', 'CC BY-SA 4.0'),
  arabia: lugar('arabia', 'Vale de Omã, na época das chuvas', 'Muiad123', 'CC BY-SA 4.0'),
  india: lugar('india', 'Praia no sul da Índia', 'Alexey Komarov', 'CC BY 3.0'),
  sudeste: lugar('sudeste', 'Floresta de Khao Sok, Tailândia', 'Vyacheslav Argenberg', 'CC BY 4.0'),
  australia: lugar('australia', 'Kakadu, norte da Austrália', 'Dietmar Rabich', 'CC BY-SA 4.0'),
  europa: lugar('europa', 'Inverno na Bulgária', 'Hubertgui', 'domínio público'),
  china: lugar('china', 'Inverno em Pequim, China', '山海风', 'CC BY-SA 3.0'),
  siberia: lugar('siberia', 'Oimiakon, na Sibéria', 'Maarten Takens', 'CC BY-SA 2.0'),
  beringia: lugar('beringia', 'Bois-almiscarados no Alasca', 'National Park Service', 'domínio público'),
  norte: lugar('norte', 'White Sands, Estados Unidos', 'National Park Service', 'domínio público'),
  brasil: lugar('brasil', 'Serra da Capivara, Piauí', 'LeonardoRamos', 'CC BY-SA 4.0'),
  chile: lugar('chile', 'Lago Llanquihue, sul do Chile', 'Carlos Teixidor Cadenas', 'CC BY 4.0')
};
export const quemFez = f => `Foto: ${f.autor}, ${f.licenca}`;
