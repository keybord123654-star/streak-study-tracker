// app/src/lib/motivation.ts
const MESSAGES = [
  'Logged. That time is in the bank now.',
  'Another session done. The streak holds.',
  'Small sessions add up. Nice work.',
  'You showed up. That is the whole game.',
  'Done is better than perfect. On to the next one.',
]

export function randomMotivation(): string {
  return MESSAGES[Math.floor(Math.random() * MESSAGES.length)]
}
