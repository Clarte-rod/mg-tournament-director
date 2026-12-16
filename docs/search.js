const searchTools = document.querySelector('#search-tools')
const searchForm = document.querySelector('#search-form')
const searchBox = document.querySelector('#query')
const clearButton = document.querySelector('#clear')
const searchStatus = document.querySelector('#search-status')
const topicSection = document.querySelector('#topics')
const groups = Array.from(document.querySelectorAll('.topic-group'), element => ({
  element,
  items: Array.from(element.querySelectorAll('li'), item => ({
    element: item,
    text: normalize([element.querySelector('h3').textContent, item.textContent, item.dataset.keywords].join(' ')),
  })),
}))

function normalize(text) {
  return text.normalize('NFKC').toLowerCase().replace(/[ァ-ヶ]/g, letter =>
    String.fromCharCode(letter.charCodeAt(0) - 0x60))
}

function filterTopics() {
  const terms = normalize(searchBox.value).trim().split(/\s+/).filter(Boolean)
  const searching = terms.length > 0
  let count = 0

  for (const { element, items } of groups) {
    let groupCount = 0
    for (const item of items) {
      const visible = terms.every(term => item.text.includes(term))
      item.element.hidden = !visible
      if (visible) groupCount++
    }
    element.hidden = groupCount === 0
    count += groupCount
  }

  document.body.classList.toggle('searching', searching)
  clearButton.hidden = searchBox.value.length === 0
  searchStatus.hidden = !searching
  searchStatus.textContent = count > 0 ? `${count}件の機能が見つかりました` : '該当する機能がありません。画面名や短い言葉で検索してください。'
}

searchTools.hidden = false
searchBox.addEventListener('input', filterTopics)
searchForm.addEventListener('submit', event => {
  event.preventDefault()
  filterTopics()
  topicSection.scrollIntoView()
})
clearButton.addEventListener('click', () => {
  searchBox.value = ''
  filterTopics()
  searchBox.focus()
})
for (const suggestion of document.querySelectorAll('[data-query]')) {
  suggestion.addEventListener('click', () => {
    searchBox.value = suggestion.dataset.query
    filterTopics()
    topicSection.scrollIntoView()
    document.querySelector('#topics-title').focus({ preventScroll: true })
  })
}
filterTopics()
