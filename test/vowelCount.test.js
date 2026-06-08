const { vowelCount }  = require('../vowelCount.js');

describe('vowelCount', () => {
    test('return total number of vowels - 1', ()=> {
        expect(vowelCount('Hello World')).toBe(3)
    });
    
    test('return total number of vowels - 2', ()=> {
        expect(vowelCount('A man, a plan, a canal: Panama')).toBe(10)
    });

    
    test('return zero if empty string - 3', ()=> {
        expect(vowelCount('')).toBe(0)
    });

    
    test('return -1 when argument not string - 4', ()=> {
        expect(vowelCount([])).toBe(-1)
    });

    
    test('return -1 when argument not string - 5', ()=> {
        expect(vowelCount(9)).toBe(-1)
    });
})