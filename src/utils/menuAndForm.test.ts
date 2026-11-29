import test from 'node:test';
import assert from 'node:assert/strict';
import { MENU_CATEGORIES } from '../data/restaurantData';
import {
  filterMenuCategories,
  getActiveSectionFromPositions,
  getCategoryItemCount,
  getScrollBehavior,
  validateContactForm,
} from './menuAndForm';

test('filterMenuCategories returns all 8 categories for "all" filter', () => {
  const result = filterMenuCategories(MENU_CATEGORIES, 'all');
  assert.equal(result.length, 8);
});

test('filterMenuCategories returns only matching category when filtered', () => {
  const result = filterMenuCategories(MENU_CATEGORIES, 'comida-tipica');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'comida-tipica');
  assert.equal(result[0].items.length, 11);
});

test('filterMenuCategories narrows items by search query across descriptions and titles', () => {
  const result = filterMenuCategories(MENU_CATEGORIES, 'all', 'Alberjón');
  assert.equal(result.length, 1);
  assert.equal(result[0].id, 'entradas');
  assert.equal(result[0].items.length, 1);
});

test('getCategoryItemCount calculates total and single-category counts accurately', () => {
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'desayunos'), 5);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'entradas'), 7);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'sopas'), 8);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'comida-tipica'), 11);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'cemitas'), 6);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'antojitos'), 7);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'postres'), 7);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'bebidas-no-alcoholicas'), 12);
  assert.equal(getCategoryItemCount(MENU_CATEGORIES, 'all'), 63);
});

test('validateContactForm rejects empty or malformed inputs and accepts valid data', () => {
  const invalid = validateContactForm({
    name: '',
    phone: '123',
    message: 'hi',
  });
  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.phone);
  assert.ok(invalid.errors.message);

  const valid = validateContactForm({
    name: 'Alex Rivera',
    phone: '+52 222 723 8673',
    message: 'Do you host private group tastings on Saturdays?',
  });
  assert.equal(valid.isValid, true);
  assert.deepEqual(valid.errors, {});
});

test('getActiveSectionFromPositions picks last section above threshold', () => {
  const positions = [
    { id: 'desayunos', top: -400 },
    { id: 'entradas', top: 80 },
    { id: 'sopas', top: 520 },
  ];
  assert.equal(getActiveSectionFromPositions(positions, 160, 'desayunos'), 'entradas');
  assert.equal(getActiveSectionFromPositions(positions, 50, 'desayunos'), 'desayunos');
  assert.equal(getActiveSectionFromPositions(positions, 600, 'desayunos'), 'sopas');
});

test('getScrollBehavior respects reduced-motion preference', () => {
  assert.equal(getScrollBehavior(true), 'auto');
  assert.equal(getScrollBehavior(false), 'smooth');
});
