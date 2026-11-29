import { expect, test } from 'claude-code/testing'

for (const surface of ['terminal', 'desktop'] as const) {
  test(`button rewrites the draft, Undo restores it (${surface})`, async ($, on) => {
    let box = 'make email to boss ask raise'
    on('prompt.read', () => ({ value: { text: box, cursor: box.length } }) as never)
    on('model.complete', () => ({ value: { isAnswered: true, text: 'Write a polite email to my manager asking for a raise.', usage: { input_tokens: 1, output_tokens: 1 } } }) as never)
    on('prompt.fill', (_, e) => { box = e.text; return { isFilled: true, text: e.text, cursor: e.text.length } })

    const ui = await $.ui.mount({ plugin: 'prompt-master', surface, component: 'AbovePrompt', props: { hasSurvey: false, isWorking: false } as never })
    await ui.press({ key: 'pm' })
    expect(box).toBe('Write a polite email to my manager asking for a raise.')
    await ui.press({ key: 'undo' })
    expect(box).toBe('make email to boss ask raise')
    await ui.unmount()
  })
}
