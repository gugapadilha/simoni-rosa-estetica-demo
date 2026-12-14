/**
 * Fotos enviadas pelo Guga, convertidas em WebP por scripts/optimize_images.py.
 * "doutoraJaleco" e "doutora" são fotos da própria Dra. Simoni; as outras são
 * recortes das artes do Instagram e parecem imagens de banco. Uso só nesta
 * prévia: ver ASSETS.md.
 */
export interface Photo {
  src: string;
  alt: string;
  width: number;
  height: number;
}

const photo = (src: string, alt: string, width: number, height: number): Photo => ({ src, alt, width, height });

export const photos = {
  doutoraJaleco: photo(
    "doutora-jaleco",
    "Dra. Simoni Rosa de jaleco branco, sorrindo, na recepção do consultório",
    480,
    598,
  ),
  doutora: photo("doutora-notebook", "Dra. Simoni Rosa de blusa verde, segurando um notebook no consultório", 485, 599),
  espelho: photo("espelho", "Mulher de perfil olhando o próprio nariz em um espelho de mão", 690, 405),
  perfil: photo("perfil", "Perfil de mulher loira com cabelos ondulados", 530, 470),
  sorrisoMaduro: photo("sorriso-maduro", "Mulher madura sorrindo, com a mão no pescoço", 687, 515),
  labios: photo("labios", "Mulher sorrindo de batom vermelho, cobrindo os olhos com a mão", 490, 545),
} as const;
