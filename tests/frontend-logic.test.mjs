import test from 'node:test';
import assert from 'node:assert/strict';
import {validateProfile} from '../react/utils/profileRules.js';
import {validateBooking,calculatePricing} from '../react/utils/bookingRules.js';
import {filterPackages,hasActiveFilters,DEFAULT_FILTERS} from '../react/utils/filterPackages.js';
const person={name:'Demo Traveller',email:'demo@example.com',phone:'9876543210'};
test('valid and invalid profile',()=>{
  assert.deepEqual(validateProfile(person),{});
  assert.deepEqual(Object.keys(validateProfile({name:'X',email:'bad',phone:'123'})),['name','email','phone']);
});
test('booking validation and bounds',()=>{
  assert.deepEqual(validateBooking({...person,date:'2027-01-01',guests:'2',requests:''},'2026-12-12'),{});
  assert.ok(validateBooking({...person,date:'2025-01-01',guests:'7',requests:'x'.repeat(1001)},'2026-12-12').requests);
});
test('demo booking price',()=>{
  assert.equal(calculatePricing('flights',{price:1000},2,true).total,3998);
  assert.equal(calculatePricing('hotels',{price:1000},2,true).total,2998);
});
test('filter search, sort and reset',()=>{
  const items=[{name:'Paris',price:30000,highlights:[]},{name:'Bali',price:20000,highlights:[]}];
  assert.deepEqual(filterPackages(items,{...DEFAULT_FILTERS,query:'bali'},50000),[items[1]]);
  assert.deepEqual(filterPackages(items,DEFAULT_FILTERS,50000),[items[1],items[0]]);
  assert.equal(items[0].name,'Paris');
  assert.equal(hasActiveFilters({...DEFAULT_FILTERS,sort:'priceDesc'}),true);
});
