'use strict'

// Temporary launcher test page (build plan, Stages 0 and 1). Removed before v1.0.0.

const providers = [
  {
    name: 'Microsoft 365 Copilot Chat',
    open: 'https://m365.cloud.microsoft/chat',
    prefill: [{ label: '?q=', url: 'https://m365.cloud.microsoft/chat?q=' }],
  },
  {
    name: 'Copilot (consumer)',
    open: 'https://copilot.microsoft.com/',
    prefill: [{ label: '?q=', url: 'https://copilot.microsoft.com/?q=' }],
  },
  {
    name: 'ChatGPT',
    open: 'https://chatgpt.com/',
    prefill: [{ label: '?q=', url: 'https://chatgpt.com/?q=' }],
  },
  {
    name: 'Gemini',
    open: 'https://gemini.google.com/app',
    prefill: [
      { label: '?q=', url: 'https://gemini.google.com/app?q=' },
      { label: '?prompt=', url: 'https://gemini.google.com/app?prompt=' },
    ],
  },
]

const outcomes = [
  'Not checked',
  'Prompt filled in, complete',
  'Prompt filled in, cut short',
  'Sent automatically',
  'Empty: pasting worked',
  'Empty: pasting failed',
  'Opened the app instead',
  'Nothing opened',
]

const filler =
  'Write three hinge questions for a Year 10 class studying Pearson Edexcel International GCSE ' +
  'Physics (4PH1), Section 2 Electricity, (c) Energy and voltage in circuits. Give four options ' +
  'for each, name the misconception behind each wrong option, and say what to do next. '

/** A prompt of exactly `size` characters that ends with a marker, so a cut-off is easy to see. */
function makePrompt(size) {
  const head =
    'PromptBuilder launcher test.\n' +
    'Special characters: £ – ≥ “double” ‘single’ & < > # % ? = + 🧪\n\n'
  const end = '\nEND-OF-PROMPT'
  let body = head
  while (body.length < size) body += filler
  return body.slice(0, Math.max(0, size - end.length)) + end
}

const $ = (id) => document.getElementById(id)
let promptText = ''
let attempt = 0

function updatePrompt() {
  promptText = makePrompt(Number($('size').value))
  $('prompt').value = promptText
  $('prompt-length').textContent = `${promptText.length.toLocaleString('en-GB')} characters`
  for (const el of document.querySelectorAll('[data-url-base]')) {
    const length = el.dataset.urlBase.length + encodeURIComponent(promptText).length
    el.textContent = `${el.dataset.label} link: ${length.toLocaleString('en-GB')} characters`
  }
}

const clipboardApi = Boolean(window.isSecureContext && navigator.clipboard?.writeText)

/**
 * The older route: select the text in a hidden box and run the browser's Copy command.
 * It works on plain http pages, where browsers turn the Clipboard API off.
 */
function fallbackCopy(text) {
  const area = document.createElement('textarea')
  area.value = text
  area.readOnly = true
  area.className = 'offscreen'
  document.body.append(area)
  area.select()
  area.setSelectionRange(0, text.length)
  let copied
  try {
    copied = document.execCommand('copy')
  } catch {
    copied = false
  }
  area.remove()
  return copied
}

/** Starts the copy straight away (inside the click) and returns a promise of what happened. */
function copy(text) {
  if (!clipboardApi) {
    return Promise.resolve(fallbackCopy(text) ? 'copied (fallback)' : 'failed (fallback)')
  }
  return navigator.clipboard.writeText(text).then(
    () => 'copied',
    (error) => (fallbackCopy(text) ? 'copied (fallback)' : `failed (${error.name})`),
  )
}

function openTab(url) {
  const win = window.open(url, '_blank')
  if (!win) return 'blocked'
  try {
    win.opener = null
  } catch {
    // Cross-origin handles may refuse this; the page is opened either way.
  }
  return 'opened'
}

async function run(provider, method, url) {
  const size = promptText.length
  let clipboard
  let tab
  if (method === 'copy, then open') {
    const pending = copy(promptText)
    tab = openTab(url)
    clipboard = await pending
  } else if (method === 'open, then copy') {
    tab = openTab(url)
    clipboard = await copy(promptText)
  } else if (method === 'copy, wait, then open') {
    clipboard = await copy(promptText)
    tab = openTab(url)
  } else {
    const pending = copy(promptText)
    tab = openTab(url + encodeURIComponent(promptText))
    clipboard = await pending
  }
  addResult(provider.name, method, size, clipboard, tab)
}

function addResult(tool, method, size, clipboard, tab) {
  attempt += 1
  const row = document.createElement('tr')
  const time = new Date().toLocaleTimeString('en-GB')
  for (const [text, good] of [
    [time],
    [tool],
    [method],
    [size.toLocaleString('en-GB')],
    [clipboard, clipboard.startsWith('copied')],
    [tab, tab === 'opened'],
  ]) {
    const cell = document.createElement('td')
    cell.textContent = text
    if (good !== undefined) cell.className = good ? 'ok' : 'bad'
    row.append(cell)
  }
  const cell = document.createElement('td')
  const select = document.createElement('select')
  select.setAttribute('aria-label', `Outcome of attempt ${attempt}`)
  for (const outcome of outcomes) select.append(new Option(outcome, outcome))
  cell.append(select)
  row.append(cell)
  $('results').append(row)
}

function resultsText() {
  const lines = [
    `Launcher test results, ${new Date().toLocaleString('en-GB')}`,
    `Device: ${$('device').value.trim() || '(not given)'}`,
    `Page: ${location.origin} (${window.isSecureContext ? 'secure' : 'not secure'}; ${clipboardApi ? 'Clipboard API' : 'fallback copy only'})`,
    `Browser: ${navigator.userAgent}`,
    '',
    'Time | Tool | Method | Size | Clipboard | New tab | Outcome',
  ]
  for (const row of $('results').rows) {
    const cells = [...row.cells].map((cell) => {
      const select = cell.querySelector('select')
      return select ? select.value : cell.textContent
    })
    lines.push(cells.join(' | '))
  }
  return lines.join('\n')
}

function describePage() {
  const items = [
    window.isSecureContext
      ? 'This page is secure (https), so the Clipboard API can be used.'
      : 'This page is not secure (plain http), so browsers turn the Clipboard API off. The older copy method is used instead; the live site will be https.',
    `Address: ${location.origin}`,
  ]
  for (const text of items) {
    const item = document.createElement('li')
    item.textContent = text
    $('environment').append(item)
  }
}

function checkPaste() {
  const text = $('paste-check').value
  if (!text) {
    $('paste-result').textContent = ''
    return
  }
  const complete = text.includes('END-OF-PROMPT')
  const matches = text === promptText
  $('paste-result').textContent =
    `${text.length.toLocaleString('en-GB')} characters pasted. ` +
    (matches
      ? 'It matches the test prompt exactly.'
      : complete
        ? 'It ends with END-OF-PROMPT but is not the current test prompt.'
        : 'This is not the test prompt: the copy did not work.')
}

function buildProviders() {
  const container = $('providers')
  for (const provider of providers) {
    const section = document.createElement('section')
    section.className = 'provider'
    const heading = document.createElement('h3')
    heading.textContent = provider.name
    const buttons = document.createElement('div')
    buttons.className = 'buttons'

    const actions = [
      ['copy, then open', provider.open],
      ['open, then copy', provider.open],
      ['copy, wait, then open', provider.open],
      ...provider.prefill.map((p) => [`pre-fill link ${p.label}`, p.url]),
    ]
    for (const [method, url] of actions) {
      const button = document.createElement('button')
      button.type = 'button'
      button.textContent = `${provider.name}: ${method}`
      button.addEventListener('click', () => run(provider, method, url))
      buttons.append(button)
    }

    const meta = document.createElement('div')
    meta.className = 'meta'
    for (const p of provider.prefill) {
      const line = document.createElement('div')
      line.dataset.urlBase = p.url
      line.dataset.label = p.label
      meta.append(line)
    }
    section.append(heading, buttons, meta)
    container.append(section)
  }
}

document.addEventListener('DOMContentLoaded', () => {
  describePage()
  buildProviders()
  updatePrompt()
  $('paste-check').addEventListener('input', checkPaste)
  $('size').addEventListener('change', updatePrompt)
  $('copy-only').addEventListener('click', async () => {
    addResult('(none)', 'copy only', promptText.length, await copy(promptText), 'n/a')
  })
  $('copy-results').addEventListener('click', async () => {
    const text = resultsText()
    $('results-text').value = text
    const result = await copy(text)
    $('copy-results-status').textContent = result.startsWith('copied')
      ? 'Results copied. Paste them back to Claude.'
      : 'Copy failed: select the text below and copy it by hand.'
  })
})
