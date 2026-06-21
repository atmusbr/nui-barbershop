/**
 * Formatadores numéricos pt-BR reusados. Instanciar `Intl.NumberFormat` a cada
 * chamada é caro em listas/grids (roda a cada render); o resultado formatado é
 * idêntico ao do formatter avulso.
 */
const numberFormatter = new Intl.NumberFormat("pt-BR");
const fixedFormatters = new Map();

const fixed = (digits) => {
  let formatter = fixedFormatters.get(digits);
  if (!formatter) {
    formatter = new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    });
    fixedFormatters.set(digits, formatter);
  }
  return formatter;
};

/**
 * Formata um número no locale pt-BR (sem casas decimais fixas).
 * @param {number} value
 * @returns {string}
 */
export const formatNumber = (value) => numberFormatter.format(value);

/**
 * Formata com casas decimais fixas (min = max = digits), formatter cacheado.
 * @param {number} value
 * @param {number} digits
 * @returns {string}
 */
export const formatFixed = (value, digits) => fixed(digits).format(value);
