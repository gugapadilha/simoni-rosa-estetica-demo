/**
 * Recortes dos posts do Instagram @drasimonirosa enviados pelo Guga, sem o
 * texto das artes, convertidos em WebP por scripts/optimize_images.py.
 * Só "doutora" é foto da própria Dra. Simoni; as outras parecem imagens de
 * banco usadas nas artes. Uso só nesta prévia: ver ASSETS.md.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const photo = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });

export const photos = {
  doutora: photo("doutora", "Dra. Simoni Rosa sorrindo, de blusa verde, no consultório", 365, 445),
  rostoMaos: photo("rosto-maos", "Mulher de cabelos castanhos com as mãos no rosto, olhar sereno", 432, 478),
  brincos: photo("brincos", "Retrato de mulher com maquiagem suave e brincos de cristal", 412, 500),
  espelho: photo("espelho", "Mulher de perfil olhando o próprio nariz em um espelho de mão", 690, 405),
  perfil: photo("perfil", "Perfil de mulher loira com cabelos ondulados", 530, 470),
  sorrisoMaduro: photo("sorriso-maduro", "Mulher madura sorrindo, com a mão no pescoço", 687, 515),
  labios: photo("labios", "Mulher sorrindo de batom vermelho, cobrindo os olhos com a mão", 490, 545),
} as const;
