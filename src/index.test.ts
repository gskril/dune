import { expect, test } from 'bun:test'

import { Dune } from '.'

test('should throw an error if no API key is provided', () => {
  expect(() => new Dune('')).toThrow()
})
