import { describe, expect, it } from 'vitest';
import { passwordRequirements, validateBrew, validateUsername } from './validation.js';

const valid = {
  bean: 'Copperline · Pink Bourbon',
  origin: 'Colombia, Huila',
  method: 'Pour-over',
  grind: 'Medium-fine',
  ratio: '1:16',
  brewTime: '3:30',
  tempF: '200',
  rating: 4,
  notes: '',
  date: '2026-12-01',
};

describe('validateBrew', () => {
  it('accepts the demo recipe', () => {
    expect(validateBrew(valid)).toEqual({});
  });
  it('reports each invalid field', () => {
    const errors = validateBrew({ ...valid, bean: '', ratio: 'x', tempF: '500', rating: 0 });
    expect(Object.keys(errors).sort()).toEqual(['bean', 'rating', 'ratio', 'tempF']);
    expect(errors.tempF).toMatch(/°F/);
  });
});

describe('auth rules', () => {
  it('enforces the 6-character minimum', () => {
    expect(passwordRequirements('abc').find((r) => r.id === 'length').met).toBe(false);
    expect(passwordRequirements('abcdef').every((r) => r.met)).toBe(true);
    expect(passwordRequirements('avery1', 'avery1').find((r) => r.id === 'username').met).toBe(
      false,
    );
  });
  it('validates usernames', () => {
    expect(validateUsername('')).not.toBe('');
    expect(validateUsername('ok.name')).toBe('');
    expect(validateUsername('no spaces')).not.toBe('');
  });
});
