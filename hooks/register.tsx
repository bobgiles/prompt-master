import { atom, read, update } from 'claude-code'
import type { Register } from 'claude-code'

const isBusy = atom({ plugin: 'prompt-master', key: 'isBusy' } as const, false)
const original = atom({ plugin: 'prompt-master', key: 'original' } as const, null)

const SYSTEM = `You are Prompt Master. You rewrite a user's rough prompt into a clear, effective prompt for an AI assistant.
Rules:
- Keep the user's intent, facts, names and constraints exactly. Never invent requirements, data or details they did not give.
- Make the goal explicit in the first sentence.
- Add structure only where it helps: context, the task, constraints, and the desired output format.
- Where something essential is missing, add a short bracketed placeholder like [target audience?] instead of guessing.
- Fix spelling and grammar. Keep it concise; do not pad.
- Write it in the user's voice (first person), addressed to the assistant.
Return ONLY the rewritten prompt. No preamble, no quotes, no explanation.`

type $Any = Parameters<Parameters<Parameters<Register>[0]>[2]>[0]

async function rewrite($: $Any, rough: string): Promise<string | null> {
  const r = await $.model.complete({
    model: 'sonnet',
    system: SYSTEM,
    prompt: `Rough prompt:\n<<<\n${rough}\n>>>`,
    maxTokens: 2048,
    timeoutMs: 60000,
  })
  return r.isAnswered && r.text.trim() ? r.text.trim() : null
}

async function runOnBox($: $Any) {
  if (await read($, isBusy)) return
  const { text } = await $.prompt.read()
  const rough = text.trim()
  if (!rough) {
    $.ui.toast('Type a rough prompt first, then tap Prompt Master (or use /prompt-master <text>).')
    return
  }
  await update($, isBusy, () => true)
  try {
    const better = await rewrite($, rough)
    if (!better) { $.ui.toast('Prompt Master: the rewrite failed, your draft is unchanged.'); return }
    await update($, original, () => text)
    const f = await $.prompt.fill({ text: better, mode: 'replace' })
    $.ui.toast(f.isFilled ? 'Prompt rewritten. Review it, then send.' : 'Could not write to the prompt box.')
  } finally {
    await update($, isBusy, () => false)
  }
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'prompt-master',
      description: 'Rewrite a rough prompt into a better one (puts it in the prompt box to review).',
      argumentHint: '[rough prompt]',
    })
    return next(e)
  })

  on('command.run', { command: 'prompt-master' }, async ($, e) => {
    const rough = e.args.trim()
    if (!rough) { await runOnBox($); return { text: 'Prompt Master ran on the prompt box.', isTextDisplayOnly: true } }
    const better = await rewrite($, rough)
    if (!better) return { text: 'Prompt Master: the rewrite failed.' }
    await update($, original, () => rough)
    const f = await $.prompt.fill({ text: better, mode: 'replace' })
    return { text: f.isFilled ? 'Rewritten prompt is in the box. Review, then send.' : `Rewritten prompt (copy it):\n\n${better}` }
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    if (e.props.hasSurvey || e.props.isWorking) return next(e)
    const { Box, Button, Text } = $.ui.resolve(e)
    const busy = await read($, isBusy)
    const prev = await read($, original)
    return (
      <Box>
        {busy ? (
          <Text dimColor>Prompt Master is rewriting…</Text>
        ) : (
          <Button key="pm" label="✨ Prompt Master" onPress={() => runOnBox($)} />
        )}
        {!busy && prev !== null ? (
          <Button
            key="undo"
            label="Undo"
            onPress={async () => {
              await $.prompt.fill({ text: prev, mode: 'replace' })
              await update($, original, () => null)
            }}
          />
        ) : null}
      </Box>
    )
  })
}
