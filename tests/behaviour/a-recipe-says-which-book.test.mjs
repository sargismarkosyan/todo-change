// specs/features/books/a-recipe-says-which-book.feature

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rule } from '../support/covers.mjs';
import { openApp, openHome } from '../support/app.mjs';
import { declared, ruleFor } from '../support/palette.mjs';

/** The book each recipe is in, as the Background writes them down. */
const SHELF = {
  'Apple cake': 'Sweets',
  'Lemon drizzle': 'Sweets',
  'Roast chicken': 'Dinner',
  'Lemon chicken': 'Dinner',
};

/**
 * The Background: two books of two, built through the box, then coloured the
 * way a book is coloured — from inside it, one press on a swatch.
 *
 * `colours` names what each book ends up bound in; a book left out of it keeps
 * the red it has always had.
 */
async function shelf(colours = {}, starred = []) {
  const app = await openApp();
  await app.renameBook('Sweets');
  await app.makeBook('Dinner');
  await app.writeDown('Lemon chicken');
  await app.writeDown('Roast chicken');
  await app.openBookNamed('Sweets');
  await app.writeDown('Lemon drizzle');
  await app.writeDown('Apple cake');

  for (const [book, colour] of Object.entries(colours)) {
    await app.openBookNamed(book);
    await app.colourBook(colour);
  }
  // A star is pressed on a row of the contents, so each one is starred where it
  // lives.
  for (const name of starred) {
    await app.openBookNamed(SHELF[name]);
    await app.star(name);
  }
  return app;
}

const frontDoor = async (colours, starred, day = '2026-08-21') =>
  await openHome(await (await shelf(colours, starred)).stored(), { day });

rule('every-recipe-naming-its-book-wears-its-colour', () => {
  test('the front door, with two books coloured', async () => {
    const app = await frontDoor({ Sweets: 'green', Dinner: 'plum' }, [
      'Apple cake',
      'Roast chicken',
    ]);

    assert.deepEqual(await app.worn('favourites'), [
      ['Apple cake', 'Sweets', 'green'],
      ['Roast chicken', 'Dinner', 'plum'],
    ]);
  });

  test('the picks wear them too', async () => {
    const app = await frontDoor({ Sweets: 'green', Dinner: 'plum' }, []);
    const picks = await app.worn('picks');

    assert.ok(picks.length > 0, 'nothing was offered to check');
    for (const [name, book, colour] of picks) {
      assert.equal(book, SHELF[name], `${name} names the book it is in`);
      assert.equal(colour, { Sweets: 'green', Dinner: 'plum' }[book], `${name} wears ${book}'s`);
    }
  });

  test('a search reaching into both books', async () => {
    const app = await shelf({ Sweets: 'green', Dinner: 'blue' });
    await app.search('lemon');

    assert.deepEqual(await app.worn('results'), [
      ['Lemon drizzle', 'Sweets', 'green'],
      ['Lemon chicken', 'Dinner', 'blue'],
    ]);
  });

  test('a result follows the book it names, not the book on screen', async () => {
    // The one this row is for: searching from inside the plum book for
    // something that lives in the green one. A mark reading the open book would
    // be confidently wrong here and right everywhere else.
    const app = await shelf({ Sweets: 'green', Dinner: 'plum' });
    await app.openBookNamed('Dinner');
    await app.search('drizzle');

    assert.equal(await app.binding(), 'plum', 'the page is still the plum book');
    assert.deepEqual(await app.worn('results'), [['Lemon drizzle', 'Sweets', 'green']]);
  });

  test('a book nobody has coloured wears the red it always has', async () => {
    const app = await frontDoor({}, ['Roast chicken']);

    assert.deepEqual(await app.worn('favourites'), [['Roast chicken', 'Dinner', 'red']]);
  });

  test('the colour is the mark, never the word', async () => {
    const app = await frontDoor({ Sweets: 'plum' }, ['Apple cake']);

    assert.deepEqual(await app.worn('favourites'), [['Apple cake', 'Sweets', 'plum']]);
    // jsdom computes no pseudo-element styles and does not resolve var(), so
    // which token each half draws from is read off the stylesheet the browser is
    // served — the same way the ribbon and the stitching are checked. The point
    // is that they are two tokens: the mark moves with the book, the name never
    // does.
    assert.equal(declared(ruleFor('.result__book'), 'color'), 'var(--red)');
    assert.equal(declared(ruleFor('.result__book::after'), 'background'), 'var(--thread)');
    assert.equal(declared(ruleFor('.result__book::after'), 'content'), '""');
  });
});
