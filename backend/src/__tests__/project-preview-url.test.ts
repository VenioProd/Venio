import { describe, expect, it } from 'vitest'
import { normalizePreviewUrl } from '../routes/admin/projects/core.js'

describe('normalizePreviewUrl', () => {
  it('garde un lien https et refuse tout le reste', () => {
    expect(normalizePreviewUrl(' https://preview.example.com/a ')).toBe('https://preview.example.com/a')
    expect(normalizePreviewUrl('http://preview.example.com')).toBe('')
    expect(normalizePreviewUrl('javascript:alert(1)')).toBe('')
    expect(normalizePreviewUrl('data:text/html,x')).toBe('')
    expect(normalizePreviewUrl('pas une url')).toBe('')
    expect(normalizePreviewUrl(42)).toBe('')
    expect(normalizePreviewUrl('')).toBe('')
  })
})
