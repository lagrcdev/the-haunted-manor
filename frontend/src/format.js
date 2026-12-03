export function formatDate(date) {
  const [annee, mois, jour] = date.split('-')
  return `${jour}/${mois}/${annee}`
}

export function formatPrix(prix) {
  return Number(prix).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR' })
}
