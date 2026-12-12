import { describe, it, expect } from 'vitest';
import { validateProfile } from '../utils/profileRules.js';
import { calculatePricing, validateBooking } from '../utils/bookingRules.js';
import { filterPackages, DEFAULT_FILTERS } from '../utils/filterPackages.js';
const person = { name:'Demo Traveller', email:'demo@example.com', phone:'9876543210' };
describe('Validation and pricing', () => {
  it('accepts a valid profile and rejects invalid fields', () => {
    expect(validateProfile(person)).toEqual({});
    expect(Object.keys(validateProfile({name:'X',email:'bad',phone:'123'}))).toEqual(['name','email','phone']);
  });
  it('rejects past dates and too many travellers', () => {
    const errors = validateBooking({...person,date:'2025-01-01',guests:'7',requests:''}, '2026-01-01');
    expect(errors).toHaveProperty('date'); expect(errors).toHaveProperty('guests');
  });
  it('uses per-traveller pricing for flights and per-unit pricing for hotels', () => {
    expect(calculatePricing('flights',{price:1000},2,true).total).toBe(3998);
    expect(calculatePricing('hotels',{price:1000},2,true).total).toBe(2998);
  });
  it('filters packages without mutating input', () => {
    const items = [{name:'Paris',highlights:[],price:30000},{name:'Bali',highlights:[],price:20000}];
    expect(filterPackages(items,{...DEFAULT_FILTERS,query:'bali'},50000)).toEqual([items[1]]);
    expect(filterPackages(items,DEFAULT_FILTERS,50000)).toEqual([items[1],items[0]]);
    expect(items[0].name).toBe('Paris');
  });
});
