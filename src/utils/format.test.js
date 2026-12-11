import { describe, expect, it } from 'vitest';
import {
  formatBrewTime,
  formatBrewTimeInput,
  formatRatio,
  parseBrewTime,
  parseRatio,
} from './format.js';

describe('ratio', () => {
  it('parses common inputs', () => {
    expect(parseRatio('1:16')).toBe(16);
    expect(parseRatio(' 1 : 15.5 ')).toBe(15.5);
    expect(parseRatio('16')).toBe(16);
    expect(parseRatio('1:2')).toBe(2);
  });
  it('rejects nonsense', () => {
    expect(parseRatio('')).toBeNull();
    expect(parseRatio('2:16')).toBeNull();
    expect(parseRatio('1:99')).toBeNull();
    expect(parseRatio('abc')).toBeNull();
  });
  it('formats', () => {
    expect(formatRatio(16)).toBe('1:16');
    expect(formatRatio(2.2)).toBe('1:2.2');
  });
});

describe('brew time', () => {
  it('parses m:ss and h:mm:ss', () => {
    expect(parseBrewTime('3:30')).toBe(210);
    expect(parseBrewTime('0:28')).toBe(28);
    expect(parseBrewTime('14:00:00')).toBe(50400);
    expect(parseBrewTime('3:75')).toBeNull();
    expect(parseBrewTime('')).toBeNull();
  });
  it('round-trips for the form', () => {
    expect(formatBrewTimeInput(210)).toBe('3:30');
    expect(parseBrewTime(formatBrewTimeInput(50400))).toBe(50400);
  });
  it('formats for display', () => {
    expect(formatBrewTime(28)).toBe('28 sec');
    expect(formatBrewTime(210)).toBe('3:30');
    expect(formatBrewTime(48600)).toBe('13 hr 30 min');
  });
});
