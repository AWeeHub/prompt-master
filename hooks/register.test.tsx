import { expect, test } from 'claude-code/testing'

const BAND = {
  plugin: 'prompt-master',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 30,
    bodyColumns: 80,
    scroll: { offset: 0, bodyRows: 29 },
    view: {},
  },
} as const

const USAGE = {
  input_tokens: 1,
  output_tokens: 1,
  cache_creation_input_tokens: 0,
  cache_read_input_tokens: 0,
}

const answer = { value: { isAnswered: true, text: ' Better prompt. ', usage: USAGE } } as const

test('one click rewrites the draft in place, and Undo restores it', async ($, on) => {
  let box = 'fix teh bug'
  on('clock.now', () => ({ value: 1 }))
  on('model.complete', () => answer)
  on('prompt.read', () => ({ value: { text: box, cursor: box.length } }))
  on('prompt.fill', (_, e) => {
    box = e.text

    return { isFilled: true, text: box, cursor: box.length }
  })

  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  await ui.press({ key: 'run' })
  expect(box).toBe('Better prompt.')

  await ui.press({ key: 'undo' })
  expect(box).toBe('fix teh bug')
  await ui.unmount()
})

test('with no readable box, the band asks, rewrites and sends', async ($, on) => {
  const sent: string[] = []
  on('clock.now', () => ({ value: 1 }))
  on('model.complete', () => answer)
  on('prompt.read', () => ({ value: { text: '', cursor: 0 } }))
  on('prompt.submit', (_, e) => {
    sent.push(e.text)

    return { text: e.text }
  })

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'run' })
  await ui.input({ key: 'rough', text: 'make it good' })
  expect(await ui.find({ type: 'Text', text: /Better prompt\./ })).toBeDefined()

  await ui.press({ key: 'send' })
  expect(sent).toEqual(['Better prompt.'])
  await ui.unmount()
})

test('a failed rewrite leaves the draft alone', async ($, on) => {
  let fills = 0
  on('clock.now', () => ({ value: 1 }))
  on('model.complete', () => ({
    value: { isAnswered: false, reason: 'empty-reply', usage: USAGE },
  }))
  on('prompt.read', () => ({ value: { text: 'draft', cursor: 5 } }))
  on('prompt.fill', (_, e) => {
    fills += 1

    return { isFilled: true, text: e.text, cursor: 0 }
  })
  on('ui.toast', () => ({ value: undefined }))

  const ui = await $.ui.mount({ ...BAND, surface: 'desktop' })
  await ui.press({ key: 'run' })
  expect(fills).toBe(0)
  expect(await ui.find({ key: 'run' })).toBeDefined()
  await ui.unmount()
})
