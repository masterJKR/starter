import test from 'node:test'
import assert from 'node:assert/strict'
import { rentalTotal } from './price.js'

test('one day', () => assert.equal(rentalTotal(5000, 1), 5000))
test('two days', () => assert.equal(rentalTotal(5000, 2), 10000))
