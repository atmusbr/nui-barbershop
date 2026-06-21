/**
 * Formata uma duração em minutos para texto pt-BR (dias / horas / minutos).
 * @param {number} minutes
 * @returns {string}
 */
export default function formatMinutes(minutes) {
  if (minutes < 0) return "0 minutos";

  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const mins = minutes % 60;

  if (days >= 1) {
    const dl = days === 1 ? "dia" : "dias";
    if (hours === 0) return `${days} ${dl}`;
    return `${days} ${dl} e ${hours} ${hours === 1 ? "hora" : "horas"}`;
  }

  if (hours >= 1) {
    const hl = hours === 1 ? "hora" : "horas";
    if (mins === 0) return `${hours} ${hl}`;
    return `${hours} ${hl} e ${mins} ${mins === 1 ? "minuto" : "minutos"}`;
  }

  return `${minutes} ${minutes === 1 ? "minuto" : "minutos"}`;
}
