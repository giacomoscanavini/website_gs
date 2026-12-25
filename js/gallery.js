const catalog = document.querySelector('.catalog')
const field = catalog.querySelector('input')
const groups = catalog.querySelectorAll('.collection')
const choices = catalog.querySelectorAll('[data-group]')
let group = 'all'

function refresh() {
  const words = field.value.toLowerCase().trim().split(/\s+/)
  let total = 0
  choices.forEach(b => b.setAttribute('aria-pressed', b.dataset.group === group))
  groups.forEach(section => {
    let visible = 0
    section.querySelectorAll('.tile').forEach(card => {
      const text = (card.textContent + ' ' + card.dataset.search + ' ' + card.id.replaceAll('-', ' ')).toLowerCase()
      card.hidden = (group !== 'all' && group !== section.id) || !words.every(word => text.includes(word))
      if (!card.hidden) visible++
    })
    section.hidden = !visible
    total += visible
  })
  catalog.querySelector('output').textContent = total + (total === 1 ? ' project' : ' projects')
  catalog.querySelector('#empty').hidden = total > 0
}

choices.forEach(b => b.addEventListener('click', () => {
  group = b.dataset.group
  refresh()
}))
field.addEventListener('input', refresh)
field.addEventListener('keydown', event => event.stopPropagation())
function resetGallery() {
  group = 'all'
  field.value = ''
  refresh()
}
catalog.querySelector('#empty button').onclick = () => {
  resetGallery()
  field.focus()
}
window.addEventListener('hashchange', () => {
  const target = document.getElementById(location.hash.slice(1))
  if (target && target.closest('[hidden]')) {
    resetGallery()
    target.scrollIntoView()
  }
})
refresh()
