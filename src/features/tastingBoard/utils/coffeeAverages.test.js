import { describe, expect, it } from 'vitest';
import { averagesByCoffee, coffeeKey } from './coffeeAverages.js';

const r = (coffee, roaster, rating) => ({ coffee, roaster, rating });

describe('averagesByCoffee', () => {
  it('groups by coffee and roaster, ignoring case and spaces', () => {
    const reviews = [
      r('Pink Bourbon', 'Copperline', 5),
      r(' pink bourbon', 'COPPERLINE ', 4),
      r('Pink Bourbon', 'Hearth & Kiln', 2),
    ];
    const averages = averagesByCoffee(reviews);
    expect(averages.get(coffeeKey(reviews[0]))).toEqual({ average: 4.5, count: 2 });
    expect(averages.get(coffeeKey(reviews[2]))).toEqual({ average: 2, count: 1 });
  });

  it('rounds to one decimal place', () => {
    const reviews = [r('A', 'B', 5), r('A', 'B', 4), r('A', 'B', 4)];
    expect(averagesByCoffee(reviews).get('a|b').average).toBe(4.3);
  });
});
