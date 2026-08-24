// specs/features/suggesting/marking-up.feature

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rule } from '../support/covers.mjs';
import { at, change, drafts, fakeModel, openApp, remove } from '../support/app.mjs';

/** The Background: "Apple pie" open, with two ingredients already in it. */
async function book(model) {
  const app = await openApp(model);
  await app.renameBook('Sweets');
  await app.writeDown('Apple pie');
  await app.settle();
  if (await app.offeredAi()) await app.acceptOffer();
  await app.give('Apple pie', 'ingredient', ['200g plain flour', '3 apples']);
  await app.openRecipe('Apple pie');
  return app;
}

const drafting = (...ingredients) => fakeModel({ drafts: drafts(ingredients, []) });

rule('draft-can-change-a-line', () => {
  test('the amount was wrong', async () => {
    const app = await book(drafting(change(0, '300g plain flour')));

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'ingredients'), [
      ['200g plain flour', 'going'],
      ['300g plain flour', 'becoming'],
      ['3 apples', 'mine'],
    ]);
    assert.deepEqual(await app.ingredients('Apple pie'), ['200g plain flour', '3 apples']);
  });

  test('taking it puts the new text where the old one was', async () => {
    const app = await book(drafting(change(0, '300g plain flour')));

    await app.askForDraft('Apple pie');
    await app.settle();
    await app.acceptProposal('300g plain flour');
    await app.settle();

    assert.deepEqual(await app.ingredients('Apple pie'), ['300g plain flour', '3 apples']);
  });

  test('the new text is there when he comes back', async () => {
    const app = await book(drafting(change(0, '300g plain flour')));

    await app.askForDraft('Apple pie');
    await app.settle();
    await app.acceptProposal('300g plain flour');
    await app.settle();

    const back = await app.reload();
    await back.openRecipe('Apple pie');
    assert.deepEqual(await back.ingredients('Apple pie'), ['300g plain flour', '3 apples']);
  });
});

rule('draft-can-take-a-line-out', () => {
  test('struck through, and still there', async () => {
    const app = await book(drafting(remove(1, '3 apples')));

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'ingredients'), [
      ['200g plain flour', 'mine'],
      ['3 apples', 'going'],
    ]);
    assert.deepEqual(await app.ingredients('Apple pie'), ['200g plain flour', '3 apples']);
  });

  test('taking it is what takes the line out', async () => {
    const app = await book(drafting(remove(1, '3 apples')));

    await app.askForDraft('Apple pie');
    await app.settle();
    await app.acceptProposal('3 apples');
    await app.settle();

    assert.deepEqual(await app.ingredients('Apple pie'), ['200g plain flour']);
  });

  test('turning the draft down leaves every struck line alone', async () => {
    const app = await book(drafting(remove(1, '3 apples')));

    await app.askForDraft('Apple pie');
    await app.settle();
    await app.dismissDraft();
    await app.settle();

    assert.deepEqual(await app.ingredients('Apple pie'), ['200g plain flour', '3 apples']);
  });

  test('a struck line is still stored, so it survives the tab', async () => {
    const app = await book(drafting(remove(1, '3 apples')));

    await app.askForDraft('Apple pie');
    await app.settle();

    const back = await app.reload();
    await back.openRecipe('Apple pie');
    assert.deepEqual(await back.ingredients('Apple pie'), ['200g plain flour', '3 apples']);
    assert.equal(await back.hasProposals(), false);
  });
});

rule('a-mark-up-the-app-cannot-honour-is-dropped', () => {
  test('pointing past the end', async () => {
    const app = await book(drafting(change(9, '300g plain flour'), remove(7, '3 apples')));

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'ingredients'), [
      ['200g plain flour', 'mine'],
      ['3 apples', 'mine'],
    ]);
  });

  test('no place at all, or a nonsense one', async () => {
    const app = await book(
      drafting({ text: '300g plain flour', kind: 'change' }, { index: 'no', text: 'x', kind: 'remove' }),
    );

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'ingredients'), [
      ['200g plain flour', 'mine'],
      ['3 apples', 'mine'],
    ]);
  });

  test('a line already marked up is not marked up twice', async () => {
    const app = await book(drafting(change(0, '300g plain flour'), remove(0, '200g plain flour')));

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'ingredients'), [
      ['200g plain flour', 'going'],
      ['300g plain flour', 'becoming'],
      ['3 apples', 'mine'],
    ]);
  });

  test('changing a line to what it already says is not a change', async () => {
    const app = await book(drafting(change(0, '200g Plain Flour')));

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'ingredients'), [
      ['200g plain flour', 'mine'],
      ['3 apples', 'mine'],
    ]);
  });
});

rule('the-lot-includes-the-mark-ups', () => {
  test('one of each, in one press', async () => {
    const app = await book(
      drafting(change(0, '300g plain flour'), remove(1, '3 apples'), at(2, 'a pinch of salt')),
    );

    await app.askForDraft('Apple pie');
    await app.settle();
    await app.takeWholeDraft();
    await app.settle();

    assert.deepEqual(await app.ingredients('Apple pie'), ['300g plain flour', 'a pinch of salt']);
    assert.equal(await app.hasProposals(), false);
  });
});
