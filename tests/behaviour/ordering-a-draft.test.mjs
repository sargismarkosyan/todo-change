// specs/features/suggesting/ordering-a-draft.feature

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { rule } from '../support/covers.mjs';
import { at, drafts, fakeModel, openApp } from '../support/app.mjs';

/** The Background: "Apple pie" open, with nothing under it unless asked. */
async function book(model, { method = [] } = {}) {
  const app = await openApp(model);
  await app.renameBook('Sweets');
  await app.writeDown('Apple pie');
  await app.settle();
  if (await app.offeredAi()) await app.acceptOffer();
  if (method.length > 0) await app.give('Apple pie', 'step', method);
  await app.openRecipe('Apple pie');
  return app;
}

const held = ['Heat the oven to 180C', 'Bake for 45 minutes'];

rule('proposals-sit-in-the-order-they-asked-for', () => {
  test('a bare recipe, where every place is the same place', async () => {
    const app = await book(
      fakeModel({
        drafts: drafts(
          [],
          [at(1, 'Heat the oven to 180C'), at(10, 'Serve it warm'), at(2, 'Peel and slice the apples')],
        ),
      }),
    );

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.proposed('steps'), [
      'Heat the oven to 180C',
      'Peel and slice the apples',
      'Serve it warm',
    ]);
  });

  test('past the end of what is there, still in the order asked for', async () => {
    const app = await book(
      fakeModel({ drafts: drafts([], [at(9, 'Dust it with sugar'), at(5, 'Let it cool')]) }),
      { method: held },
    );

    await app.askForDraft('Apple pie');
    await app.settle();

    assert.deepEqual(await app.groupReads('Apple pie', 'steps'), [
      ['Heat the oven to 180C', 'mine'],
      ['Bake for 45 minutes', 'mine'],
      ['Let it cool', 'proposed'],
      ['Dust it with sugar', 'proposed'],
    ]);
  });

  test('the whole method, taken, is written down in that order', async () => {
    const app = await book(
      fakeModel({
        drafts: drafts(
          [],
          [at(1, 'Heat the oven to 180C'), at(10, 'Serve it warm'), at(2, 'Peel and slice the apples')],
        ),
      }),
    );

    await app.askForDraft('Apple pie');
    await app.settle();
    await app.takeWholeDraft();
    await app.settle();

    assert.deepEqual(await app.method('Apple pie'), [
      'Heat the oven to 180C',
      'Peel and slice the apples',
      'Serve it warm',
    ]);
  });
});
