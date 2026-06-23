// app/src/lib/format.test.ts
import { describe, it, expect } from 'vitest'
import { formatSeconds } from './format'

describe('formatSeconds', () => {
  it('formats under a minute', () => {
    expect(formatSeconds(45)).toBe('00:45')
  })
  it('formats minutes and seconds', () => {
    expect(formatSeconds(125)).toBe('02:05')
  })
  it('formats over an hour', () => {
    expect(formatSeconds(3725)).toBe('1:02:05')
  })
})
