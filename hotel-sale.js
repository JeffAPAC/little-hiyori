// Sales deadlines follow the Taiwan calendar, independent of checkout dates.
function refreshHotelSales(root, now) {
  const today = new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(now)
  const archive = root.querySelector('#archive')
  for (const offer of root.querySelectorAll('article[data-sale-end]')) {
    if (today <= offer.dataset.saleEnd) continue
    const label = offer.querySelector('small strong')
    if (label) label.textContent = '歷史價｜銷售已截止'
    if (archive && (offer.compareDocumentPosition(archive) & 4)) {
      archive.parentNode.insertBefore(offer, archive.parentNode.querySelector('footer'))
    }
  }
}
if (typeof document !== 'undefined') {
  const update = () => refreshHotelSales(document, new Date())
  update()
  window.addEventListener('pageshow', update)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) update() })
}
if (typeof module !== 'undefined') module.exports = refreshHotelSales
