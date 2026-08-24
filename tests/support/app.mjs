// Opens the real app in jsdom and reads it back in the vocabulary the Gherkin
// uses: the contents, a recipe, its ingredients, its method, the open book.
//
// Tests drive this rather than the modules directly, so that a rule about what
// Theo sees is checked against what is actually on screen. index.html and
// styles.css are the real files — a test asking whether anything on screen
// offers a tick box is asking the same page the browser gets.

import { readFileSync } from 'node:fs';
import { createModel } from '../../src/suggesting.mjs';
import { JSDOM } from 'jsdom';
import { LEGACY_KEY, NOTEPADS_KEY, STORAGE_KEY } from '../../src/storage.mjs';

/**
 * The window every one of these globals starts out pointing at.
 *
 * Vue binds its node operations to whatever `document` is global the first time
 * it is imported, and a browser always has one — so in a browser there is
 * nothing here to arrange. Node has none until jsdom makes one, and a static
 * import would load the app before any test had run. Hence a window first, and
 * the app module after it: the import below is dynamic for that reason and no
 * other.
 *
 * Each test still gets a window of its own. jsdom adopts a node into whichever
 * document it is inserted into, so the tree the app draws belongs to the test
 * that asked for it. See specs/changes/0016-somebody-elses-frame.md.
 */
const BOOTSTRAP = new JSDOM('', { url: 'http://localhost/' });

/** Point the globals a library reaches for at one window. */
const globalsFor = (window) => {
  globalThis.window = window;
  globalThis.document = window.document;
  for (const name of ['Element', 'SVGElement', 'MathMLElement', 'Document', 'ShadowRoot', 'Node']) {
    if (window[name] !== undefined) globalThis[name] = window[name];
  }
};

globalsFor(BOOTSTRAP.window);

const { mountApp } = await import('../../src/app.mjs');

const HTML = readFileSync('index.html', 'utf8');
const CSS = readFileSync('src/styles.css', 'utf8');

// jsdom does not fetch subresources, so the stylesheet is inlined; and the
// module script is dropped because each test mounts the app itself.
const PAGE = HTML.replace(
  '<link rel="stylesheet" href="src/styles.css">',
  `<style>${CSS}</style>`,
).replace(/<script type="module">[\s\S]*?<\/script>/, '');

/**
 * A fresh browser with a fresh store, holding nothing at all.
 *
 * **Open in a book**, which is where all but the front door's own rules happen.
 * The app itself opens on the home when nothing in the address names a book, so
 * these go there the way a pinned tab does: the address of the open book, set
 * before anything is read or typed. See specs/features/home/spec.md.
 *
 * `model` stands in for the browser's own, and is null by default because that
 * is what most browsers have. jsdom has none of any kind, and no rule asserts
 * what a model says — see specs/features/suggesting/spec.md.
 */
export const openApp = (model = null) => open({}, model);

/** The same, with the current key already holding `books`. */
export const openStore = (books, model = null) => open({ [STORAGE_KEY]: books }, model);

/**
 * The app at the front door instead.
 *
 * `day` fixes the clock: the picks are worked out from the date, so a rule about
 * what the same day gives cannot be checked against whatever today happens to
 * be. `books` is the stored string, or nothing at all for a browser that has
 * never opened the app.
 */
export const openHome = (books = null, { day = null, model = null } = {}) =>
  open(books === null ? {} : { [STORAGE_KEY]: books }, model, 'home', day);

/** The app at an address somebody typed. Anything that names no book is the home. */
export const openAt = (address, books = null) =>
  open(books === null ? {} : { [STORAGE_KEY]: books }, null, address);

/** The same, seeded with the key version 0003 wrote. */
export const openNotepads = (notepads) => open({ [NOTEPADS_KEY]: notepads });

/** The same, seeded with the bare array every version before that wrote. */
export const openLegacy = (todos) => open({ [LEGACY_KEY]: todos });

/** For the cases that care about more than one key being there at once. */
export const openWith = (seed) => open(seed);

async function open(seed, model = null, at = 'book', day = null) {
  const dom = new JSDOM(PAGE, { url: 'http://localhost/' });
  const { window } = dom;
  const doc = window.document;

  for (const [key, value] of Object.entries(seed)) {
    if (value !== undefined && value !== null) window.localStorage.setItem(key, value);
  }

  // SortableJS reaches for the global `window` and `document`, where this app
  // takes its document as an argument. Pointing the globals at this jsdom before
  // mounting is what lets the library attach and tear down at all — and that is
  // worth exercising, because a wrong option or a markup change would otherwise
  // only be found by hand. The gesture itself still cannot run here: jsdom has
  // no layout. See specs/changes/0012-somebody-elses-drag.md.
  globalsFor(window);

  /**
   * Go to an address the way the bar does, and draw it now.
   *
   * jsdom updates `location.hash` on the spot but queues `hashchange` for the
   * next task, and almost every test below is synchronous — so the event the
   * browser would fire is fired here. jsdom's own arrives later and repaints
   * over the top of an identical page.
   */
  const goTo = (address) => {
    window.location.hash = address;
    window.dispatchEvent(new window.Event('hashchange'));
  };

  /**
   * Move through the session history, and wait until it has actually moved.
   *
   * jsdom traverses in a queued task and fires `hashchange` in another, so a
   * `history.back()` is not done when it returns — and the app draws on the
   * event, not on the call. Waiting for the address to change, then one more
   * tick for the repaint, is what makes the two lines after this readable.
   */
  const afterATick = async (move) => {
    const before = window.location.hash;
    move();
    const settle = () => new Promise((resolve) => setTimeout(resolve, 1));
    for (let tries = 0; tries < 100 && window.location.hash === before; tries += 1) {
      await settle();
    }
    await settle();
  };

  if (at !== 'book') goTo(at === 'home' ? '#/' : at);

  const { settled } = mountApp(
    doc,
    window.localStorage,
    model,
    day === null ? () => new Date() : () => new Date(`${day}T12:00:00`),
  );
  await settled();

  // The open book's address is only knowable once the app has read the store and
  // said which book that is — so this goes there after mounting, and without
  // touching storage on the way.
  if (at === 'book') {
    goTo(`#/book/${doc.getElementById('book-open').dataset.book}`);
    await settled();
  }

  const recipeEls = () => [...doc.querySelectorAll('.recipe')];
  const nameEl = (el) => el.querySelector(':scope > .recipe__row > .recipe__name');
  const contents = () => recipeEls().map((el) => nameEl(el).textContent);

  const recipe = (name) => {
    const found = recipeEls().find((el) => nameEl(el).textContent === name);
    if (!found) {
      throw new Error(
        `no recipe called "${name}" — the contents reads: ${contents().join(', ')}`,
      );
    }
    return found;
  };

  const isOpen = (name) => recipe(name).classList.contains('recipe--open');
  const groupEl = (name, group) => recipe(name).querySelector(`.recipe__${group}-lines`);
  const rows = (name, group) =>
    groupEl(name, group) === null ? [] : [...groupEl(name, group).children];

  /**
   * What the recipe actually holds — proposals are on the page, not in it.
   *
   * A line struck through because the model proposed taking it out is still a
   * line the recipe holds, so it counts here until the press that removes it.
   */
  const lines = (name, group) =>
    rows(name, group)
      .filter((el) => !el.classList.contains('proposal'))
      .map((el) => textOf(el));

  /** Every row of either group on screen, line or proposal alike. */
  const lineEls = () => [...doc.querySelectorAll('.ingredient, .step')];

  /**
   * What one row is: a line of yours, an addition, a line the model wants gone
   * or changed, or the text it would become. The four the card can draw.
   */
  const marking = (el) =>
    el.classList.contains('becoming')
      ? 'becoming'
      : el.classList.contains('going')
        ? 'going'
        : el.classList.contains('proposal')
          ? 'proposed'
          : 'mine';
  const textOf = (el) =>
    el.querySelector('[class$="__text"]')?.textContent ??
    el.querySelector('.proposal__take')?.textContent ??
    '';
  const line = (text) => {
    const found = lineEls().find((el) => textOf(el) === text);
    if (!found) throw new Error(`nothing on screen reads "${text}"`);
    return found;
  };

  const composer = (name, block) =>
    recipe(name).querySelector(`.${block}-composer`);

  // Scoped to the results list: a pick is drawn as the same kind of row, and the
  // two must never be read for each other.
  const resultEls = () => [...doc.querySelectorAll('#results .result')];
  const pickEls = () => [...doc.querySelectorAll('#picks .result')];
  const favouriteEls = () => [...doc.querySelectorAll('#favourites .result')];
  const rowReads = (el) => [
    el.querySelector('.result__name').textContent,
    el.querySelector('.result__book').textContent,
  ];
  const resultEl = (name) => {
    const found = resultEls().find(
      (el) => el.querySelector('.result__name').textContent === name,
    );
    if (!found) {
      throw new Error(
        `no result called "${name}" — the results read: ` +
          resultEls().map((el) => el.querySelector('.result__name').textContent).join(', '),
      );
    }
    return found;
  };

  const menu = () => doc.getElementById('book-menu');
  const openMenu = async () => {
    if (menu().hidden) {
      doc.getElementById('book-open').click();
      await settled();
    }
  };
  const switchControl = (name) => {
    const found = [...menu().querySelectorAll('.books__switch')].find(
      (el) => el.textContent === name,
    );
    if (!found) {
      throw new Error(
        `no book called "${name}" — the menu reads: ` +
          [...menu().querySelectorAll('.books__switch')].map((el) => el.textContent).join(', '),
      );
    }
    return found;
  };

  const driver = {
    window,
    document: doc,

    // ---- writing a recipe down ------------------------------------------

    /** Type a name into the box and press Enter — the whole of workflow 1. */
    async writeDown(name) {
      await this.type(name);
      await this.submit();
    },
    async type(name) {
      doc.getElementById('new-recipe').value = name;
    },
    async submit() {
      doc.getElementById('composer').requestSubmit();
    },
    /** What the box currently holds. */
    box: () => doc.getElementById('new-recipe').value,

    /** What the cover says. */
    masthead: () => doc.querySelector('.app__title').textContent,

    /** The recipe names in the open book, top to bottom. */
    contents,

    // ---- reading one -----------------------------------------------------

    /** Click a recipe's name, unless it is already open. */
    async openRecipe(name) {
      if (!isOpen(name)) nameEl(recipe(name)).click();
    },
    /** The same click, the other way. */
    async closeRecipe(name) {
      if (isOpen(name)) nameEl(recipe(name)).click();
    },
    isOpen,

    /** What an open recipe shows. A closed one shows neither group. */
    ingredients: (name) => lines(name, 'ingredients'),
    method: (name) => lines(name, 'steps'),

    /** Whether the ingredients are drawn above the method, which is the point. */
    async ingredientsComeFirst(name) {
      const groups = [...recipe(name).querySelectorAll('.recipe__group')];
      return (
        groups.length === 2 &&
        groups[0].classList.contains('recipe__ingredients') &&
        groups[1].classList.contains('recipe__steps')
      );
    },

    /** Whether anything at all on the page can be ticked. Nothing should be. */
    offersTickBox: () => doc.querySelector('input[type="checkbox"]') !== null,

    /** Whether a step or ingredient offers anything to type under it. */
    async offersAnythingUnder(text) {
      const el = line(text);
      return el.querySelector('form') !== null || el.querySelector('input') !== null;
    },

    // ---- filling one in --------------------------------------------------

    async addIngredient(name, text) {
      await this.submitLine(name, 'ingredient', text);
    },
    async addStep(name, text) {
      await this.submitLine(name, 'step', text);
    },
    /** Kept separate for the rules about text that is not a line. */
    async submitLine(name, block, text) {
      await this.openRecipe(name);
      composer(name, block).querySelector(`.${block}-composer__box`).value = text;
      composer(name, block).requestSubmit();
    },

    /** Setup: a recipe that already holds these, left closed as it was found. */
    async give(name, block, texts) {
      const wasOpen = isOpen(name);
      for (const text of texts) await this.submitLine(name, block, text);
      if (!wasOpen) await this.closeRecipe(name);
    },

    // ---- putting a line where it belongs ---------------------------------
    //
    // jsdom does not implement dragging, so these drive the events the app
    // actually listens for. That checks the app's handling and not the
    // browser's gesture — the real-browser pass covers the rest.

    async handleOf(text) {
      const grip = line(text).querySelector('.line-handle');
      if (!grip) throw new Error(`"${text}" has no handle`);
      return grip;
    },

    /** Put focus on a grip, the way tabbing to it does. */
    async focusHandle(text) {
      (await this.handleOf(text)).focus();
    },

    /**
     * Move a line one place, the way the arrow keys do.
     *
     * The one gesture this app still owns. Dragging belongs to SortableJS since
     * 0012 and cannot run in jsdom, which has no layout — so the rules about
     * what a move *does* are driven from here, and the gesture is checked by
     * hand in a browser.
     */
    async moveLineUp(text) {
      await this.focusHandle(text);
      await this.pressArrow('ArrowUp');
    },
    async moveLineDown(text) {
      await this.focusHandle(text);
      await this.pressArrow('ArrowDown');
    },

    /**
     * Drop a line at a position, the way a finished drag does.
     *
     * The gesture cannot run here — jsdom has no layout — but what the app does
     * when one *ends* is the app's own code, and since 0016 it is the code that
     * has to undo what the library did to the page before drawing the new order
     * out of state. So this does what SortableJS does before it calls back: it
     * moves the row itself, then reports where the row came from and went to.
     * See specs/changes/0016-somebody-elses-frame.md.
     */
    async dropLine(text, to) {
      const item = line(text);
      const from = item.parentElement;
      const oldIndex = [...from.children].indexOf(item);
      item.remove();
      from.insertBefore(item, from.children[to] ?? null);
      from.__sortable.options.onEnd({ item, from, to: from, oldIndex, newIndex: to });
    },

    /** Press an arrow on whatever handle has focus. */
    async pressArrow(key) {
      doc.activeElement.dispatchEvent(
        new window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }),
      );
    },

    /**
     * Whether a line can be picked up by its words.
     *
     * SortableJS is told `handle: '.line-handle'`, so what is checked is that
     * the option is set and that the words are not inside a grip — the library
     * enforcing it is the library's own business.
     */
    async canBeDraggedByItsWords(text) {
      const row = line(text);
      const words = row.querySelector('.ingredient__text, .step__text, .proposal__take');
      return words !== null && words.closest('.line-handle') !== null;
    },

    /** Whether it can be picked up by its grip, which is the way in. */
    canBeDraggedByItsGrip: (text) => line(text).querySelector('.line-handle') !== null,

    /** Whether every row of a group shows a grip without being reached for. */
    async everyRowShowsItsGrip(name, group) {
      const rows = [...groupEl(name, group).children];
      return rows.length > 0 && rows.every((el) => el.querySelector('.line-handle') !== null);
    },

    /**
     * How solid a grip is drawn, with nothing hovered.
     *
     * The number a step shows is drawn by the grip, so a grip that faded until
     * hovered would take the numbering with it — which features/always/spec.md
     * does not allow. jsdom cannot compute pseudo-element styles, so the number
     * itself is checked by hand in the browser; this checks the thing it rides
     * on.
     */
    gripSolidity: (text) =>
      window.getComputedStyle(line(text).querySelector('.line-handle')).opacity,

    /** Whether the handle for this line currently has focus. */
    async handleHasFocus(text) {
      return doc.activeElement === line(text).querySelector('.line-handle');
    },

    // ---- one of the usual ------------------------------------------------

    /** Press the star on a row of the contents. */
    async star(name) {
      recipe(name).querySelector('.recipe__star').click();
    },

    /** Whether a recipe carries the star, read the way a reader sees it. */
    isFavourite: (name) =>
      recipe(name).querySelector('.recipe__star').getAttribute('aria-pressed') === 'true',

    /** Whether every row of the contents offers the star at all. */
    everyRecipeOffersTheStar: () =>
      recipeEls().length > 0 &&
      recipeEls().every((el) => el.querySelector('.recipe__star') !== null),

    /** The favourites at the front door, read as the results are. */
    favourites: () => favouriteEls().map(rowReads),

    /**
     * One of the three lists with the colour column the Gherkin adds: the
     * recipe, the book it names, and what that book is bound in.
     *
     * One reader over three lists because it is one row drawn three times, and
     * a rule about all of them should not be able to pass on two.
     */
    worn: (list) =>
      ({ favourites: favouriteEls, picks: pickEls, results: resultEls })[list]().map((el) => [
        ...rowReads(el),
        el.dataset.colour,
      ]),

    /** Whether the favourites are drawn above the picks. */
    async favouritesComeFirst() {
      const lists = [...doc.querySelectorAll('#favourites, #picks')].filter((el) => !el.hidden);
      return lists.length === 2 && lists[0].id === 'favourites';
    },

    /** The headings over the two lists, or none when there is only one list. */
    headings: () =>
      [...doc.querySelectorAll('.shelf__heading')]
        .filter((el) => !el.hidden)
        .map((el) => el.textContent),

    /** Start from a favourite — the book it lives in opens, with it open. */
    async openFavourite(name) {
      const found = favouriteEls().find(
        (el) => el.querySelector('.result__name').textContent === name,
      );
      if (!found) {
        throw new Error(
          `nothing starred reads "${name}" — the favourites read: ` +
            favouriteEls().map((el) => el.querySelector('.result__name').textContent).join(', '),
        );
      }
      found.querySelector('.result__open').click();
    },

    // ---- throwing things out ---------------------------------------------

    deleteRecipe: (name) => recipe(name).querySelector('.recipe__delete').click(),
    deleteLine: (text) => line(text).querySelector('[class$="__delete"]').click(),

    // ---- what just changed, for whatever reads the page aloud -------------

    /**
     * What the announcer currently says. Always on the page, so this reads its
     * text rather than asking whether it is there.
     */
    announcement: () => doc.getElementById('announcer').textContent,

    /** Whether it is a live region at all, and the polite kind. */
    announcerRole: () => doc.getElementById('announcer').getAttribute('role'),

    /** How many of them there are. One, or it is not a live region worth having. */
    announcers: () => doc.querySelectorAll('#announcer, [role="status"]').length,

    /** Whether the announcer is drawn. It is not — it is a pixel in the corner. */
    announcerIsVisible: () => {
      const style = window.getComputedStyle(doc.getElementById('announcer'));
      return style.display !== 'none' && style.width !== '1px';
    },

    // ---- where the keyboard is left ---------------------------------------

    /** Whether focus is on the cross that throws this line out. */
    focusIsOnLineCross: (text) =>
      doc.activeElement === line(text).querySelector('[class$="__delete"]'),

    /** The same, for a recipe's own cross on the contents. */
    focusIsOnRecipeCross: (name) =>
      doc.activeElement === recipe(name).querySelector('.recipe__delete'),

    /** Whether focus is in the box that writes the next line of a group. */
    focusIsInLineBox: (name, block) =>
      doc.activeElement === composer(name, block).querySelector(`.${block}-composer__box`),

    /** Whether focus is in the box a recipe name is typed into. */
    focusIsInTheBox: () => doc.activeElement === doc.getElementById('new-recipe'),

    /** The empty-book message if it is on screen, otherwise null. */
    async message() {
      const el = doc.getElementById('empty');
      return window.getComputedStyle(el).display === 'none' ? null : el.textContent;
    },

    // ---- finding one in any book -----------------------------------------

    /** Type into the search box. Live, so there is nothing to submit. */
    async search(term) {
      const findBox = doc.getElementById('find-recipe');
      findBox.value = term;
      findBox.dispatchEvent(new window.Event('input', { bubbles: true }));
    },

    /** Empty it again, the way the native clear does. */
    async clearSearch() {
      await this.search('');
    },

    /** What the search box currently holds. */
    searchBox: () => doc.getElementById('find-recipe').value,

    /**
     * The results, top to bottom, as the Gherkin tables read them: the recipe
     * and the book it is in.
     */
    results: () => resultEls().map(rowReads),

    /** The line a result matched on, or null when it was the name that matched. */
    resultLine: (name) => resultEl(name).querySelector('.result__line')?.textContent ?? null,

    /** Open one — the book it lives in opens, with the recipe open in it. */
    openResult: (name) => resultEl(name).querySelector('.result__open').click(),

    /** Whether the contents is the thing on screen, or the results are. */
    contentsIsShowing: () => !doc.getElementById('contents').hidden,

    // ---- the front door, and the addresses -------------------------------

    /** Where the browser is. */
    address: () => window.location.hash,

    /** Whether the address names the very book the masthead says is open. */
    addressNamesTheOpenBook: () =>
      window.location.hash === `#/book/${doc.getElementById('book-open').dataset.book}`,

    /** Whether there is a box to look for a recipe in. There is, on both. */
    searchBoxIsShowing: () =>
      window.getComputedStyle(doc.getElementById('find-recipe')).display !== 'none',

    /**
     * Whether the front door is what is on screen.
     *
     * Read off the box: it is the one thing that is on a book's page and never on
     * the home's, and unlike the picks it does not come and go with a search.
     */
    atHome: () => doc.getElementById('composer').hidden,

    /** The picks, top to bottom, read the way the results are. */
    picks: () => pickEls().map(rowReads),

    /** Start from one — the book it lives in opens, with the recipe open in it. */
    async openPick(name) {
      const found = pickEls().find(
        (el) => el.querySelector('.result__name').textContent === name,
      );
      if (!found) {
        throw new Error(
          `nothing offered reads "${name}" — the picks read: ` +
            pickEls().map((el) => el.querySelector('.result__name').textContent).join(', '),
        );
      }
      found.querySelector('.result__open').click();
    },

    /**
     * Whether there is anywhere on screen to write a recipe down.
     *
     * Off the computed style rather than the attribute: `display: flex` beats
     * `hidden`, so a box that is marked away can still be sitting on the page.
     */
    canWriteARecipe: () =>
      window.getComputedStyle(doc.getElementById('composer')).display !== 'none',

    /** Press the cover, which is the way back out of a book. */
    pressCover: () => doc.querySelector('.app__home').click(),

    /** The browser's own Back and Forward. jsdom fires `hashchange` a tick late. */
    goBack: () => afterATick(() => window.history.back()),
    goForward: () => afterATick(() => window.history.forward()),

    /** Go to an address by hand, the way editing the bar does. */
    goTo: (address) => goTo(address),

    // ---- turning the AI on, and where it stands --------------------------

    /** Whether the one question is on screen. */
    offeredAi: () => !doc.getElementById('offer').hidden,

    /** Say yes. This press is also the activation the fetch needs. */
    async acceptOffer() {
      if (!await this.offeredAi()) throw new Error('nothing is offering the AI');
      doc.getElementById('offer-yes').click();
    },

    /** Say no. */
    async dismissOffer() {
      if (!await this.offeredAi()) throw new Error('nothing is offering the AI');
      doc.getElementById('offer-no').click();
    },

    /** The answer that was kept, as it is stored. */
    aiIs: () => JSON.parse(window.localStorage.getItem(STORAGE_KEY)).suggestions,

    /** The readout in the masthead, or null when there is nothing to say. */
    indicator: () =>
      doc.getElementById('ai-status').hidden
        ? null
        : doc.getElementById('ai-status').textContent,

    /** Whether the colophon is on the page — it is not, with no model. */
    hasAiControl: () => !doc.getElementById('settings').hidden,

    async openAiSettings() {
      if (!await this.hasAiControl()) throw new Error('there is no AI settings control');
      if (doc.getElementById('settings-menu').hidden) {
        doc.getElementById('settings-open').click();
      }
    },

    aiSettingsAreShut: () => doc.getElementById('settings-menu').hidden,

    /** The one switch in there. */
    async toggleAi() {
      await this.openAiSettings();
      doc.querySelector('.colophon__toggle').click();
    },

    /** How many lines the popover holds — the check that keeps it a popover. */
    async aiSettingsLines() {
      await this.openAiSettings();
      return doc.getElementById('settings-menu').querySelectorAll('button, p').length;
    },

    /** Whether anything on screen mentions a model at all. */
    mentionsModel: () =>
      doc.querySelector(
        '.drafting, .colophon:not([hidden]), .app__ai:not([hidden])',
      ) !== null,

    // ---- the draft -------------------------------------------------------

    /** Whether an open recipe offers to be drafted. */
    offersDraft: (name) => recipe(name).querySelector('.drafting__ask') !== null,

    /** Press for one. The answer arrives later, so `settle()` follows. */
    async askForDraft(name) {
      await this.openRecipe(name);
      const control = recipe(name).querySelector('.drafting__ask');
      if (!control) throw new Error(`"${name}" offers no way to ask for a draft`);
      control.click();
    },

    /** What is on offer in a group — not one line of it written down. */
    async proposed(group, name = null) {
      const of = name ?? contents()[0];
      return rows(of, group)
        .filter((el) => el.classList.contains('proposal'))
        .map((el) => el.querySelector('.proposal__take').textContent);
    },

    /**
     * A whole group as it reads on screen, saying which rows are written down
     * and which are only proposed — the one list this version is about.
     */
    async groupReads(name, group) {
      return rows(name, group).map((el) => [textOf(el), marking(el)]);
    },

    /** Take the lot in one press. */
    takeWholeDraft: () => doc.querySelector('.drafting__take-all').click(),

    /** Take one line. */
    async acceptProposal(text) {
      const found = [...doc.querySelectorAll('.proposal__take')].find(
        (el) => el.textContent === text,
      );
      if (!found) throw new Error(`nothing proposed reads "${text}"`);
      found.click();
    },

    /** Turn the whole draft down. */
    dismissDraft: () => doc.querySelector('.drafting__dismiss').click(),

    /** Whether anything at all is being proposed. */
    hasProposals: () => doc.querySelector('.proposal') !== null,

    /** What the control says right now — it says so while the model writes. */
    draftControl: (name) => recipe(name).querySelector('.drafting__ask')?.textContent ?? null,

    /** Whether it can be pressed. It cannot, while it is already working. */
    draftControlCanBePressed: (name) =>
      recipe(name).querySelector('.drafting__ask')?.disabled === false,

    /** The one line under the control, or null when there is nothing to say. */
    note: () => doc.querySelector('.drafting__note')?.textContent ?? null,

    /** Let anything the model was asked come back. */
    settle: () => new Promise((resolve) => setTimeout(resolve, 0)),

    // ---- what is stored --------------------------------------------------

    /** The raw stored string, exactly as a devtools panel would show it. */
    stored: () => window.localStorage.getItem(STORAGE_KEY),
    storedNotepads: () => window.localStorage.getItem(NOTEPADS_KEY),
    storedLegacy: () => window.localStorage.getItem(LEGACY_KEY),

    /**
     * Close the tab and open it again. A new window, the same stored string —
     * and the same browser, so the model is handed in again.
     */
    reload: (model = null) => openStore(window.localStorage.getItem(STORAGE_KEY), model),

    // ---- books -----------------------------------------------------------
    //
    // Everything below reaches through the menu, because that is where Theo
    // reaches. Reading what books exist opens it, the way looking at them does.

    /** The name of the book on screen, as the header shows it. */
    openBook: () => doc.getElementById('book-open').textContent,

    /** The books in the menu, top to bottom. */
    async books() {
      await openMenu();
      return [...menu().querySelectorAll('.books__switch')].map((el) => el.textContent);
    },

    /** Switch to another book — one click, once the menu is open. */
    async openBookNamed(name) {
      await openMenu();
      switchControl(name).click();
    },

    /** Name a new book and press Enter. */
    async makeBook(name) {
      await openMenu();
      doc.getElementById('new-book').value = name;
      menu().querySelector('.books__new').requestSubmit();
    },

    /** Rename the book on screen. */
    async renameBook(name) {
      await openMenu();
      // Reaching for the rename is a press of its own: the form it swaps in is
      // not on the page until the repaint that press causes has landed.
      menu().querySelector('.books__rename-open').click();
      await settled();
      doc.getElementById('rename-book').value = name;
      menu().querySelector('.books__rename').requestSubmit();
    },

    /** Ask to delete the book on screen. */
    async deleteBook() {
      await openMenu();
      const control = menu().querySelector('.books__delete');
      if (!control) throw new Error('the menu offers no way to delete this book');
      control.click();
    },

    /** Whether the menu offers a delete at all. */
    async offersBookDelete() {
      await openMenu();
      return menu().querySelector('.books__delete') !== null;
    },

    /** The delete question if it is on screen, otherwise null. */
    askedAbout: () => menu().querySelector('.books__question')?.textContent ?? null,

    /** Answer it. */
    agree: () => menu().querySelector('.books__confirm-yes').click(),
    decline: () => menu().querySelector('.books__confirm-no').click(),

    /** Whether the menu is on screen. */
    menuIsOpen: () => !menu().hidden,

    // ---- what a book is bound in -----------------------------------------
    //
    // The colour is a name on an element and the six hexes are in the
    // stylesheet, so what is read back here is the name — which is also what is
    // stored, and the whole reason the palette can be retuned without touching a
    // book. See src/books.mjs.

    /**
     * What the page is bound in: the ribbon down the binding edge and the
     * stitching beside it, which are one colour because a book is.
     *
     * Read off the element that sets it. jsdom computes no pseudo-element
     * styles, so that the thread and the ribbon both *draw* from it is checked
     * against the stylesheet itself — see `ruleFor` in ./palette.mjs.
     */
    binding: () => doc.querySelector('.app').dataset.colour,

    /** Whether there is a ribbon at all. There is not, at the front door. */
    ribbonIsShowing: () => !doc.getElementById('ribbon').hidden,

    /** Bind the book on screen in one of the six — one press, once the menu is open. */
    async colourBook(colour) {
      await openMenu();
      const swatch = menu().querySelector(`.books__colour[data-colour="${colour}"]`);
      if (!swatch) {
        throw new Error(
          `no swatch for "${colour}" — the strip offers: ` +
            [...menu().querySelectorAll('.books__colour')]
              .map((el) => el.dataset.colour)
              .join(', '),
        );
      }
      swatch.click();
    },

    /** The strip, left to right. */
    async swatches() {
      await openMenu();
      return [...menu().querySelectorAll('.books__colour')].map((el) => el.dataset.colour);
    },

    /** The one marked as this book's, or null when the strip is not on screen. */
    async chosenSwatch() {
      await openMenu();
      const found = [...menu().querySelectorAll('.books__colour')].find(
        (el) => el.getAttribute('aria-pressed') === 'true',
      );
      return found?.dataset.colour ?? null;
    },

    /** How the swatches read to anything reading the page aloud. */
    async swatchLabels() {
      await openMenu();
      return [...menu().querySelectorAll('.books__colour')].map((el) =>
        el.getAttribute('aria-label'),
      );
    },

    /** The books in the menu as the Gherkin reads them: the name, and its colour. */
    async bookColours() {
      await openMenu();
      return [...menu().querySelectorAll('.books__switch')].map((el) => [
        el.textContent,
        el.dataset.colour,
      ]);
    },
  };

  /**
   * Every call waits for the page to catch up before it returns.
   *
   * Vue coalesces a repaint onto a microtask where this app used to redraw on
   * the spot, so a press and the screen it produces are no longer the same tick.
   * Wrapping the whole driver here rather than sprinkling waits through the
   * rules is what keeps a behaviour test reading like the Gherkin it points at:
   * do the thing, then read the page. Readers are wrapped too, so there is one
   * rule to remember at the call site and no list of which is which.
   */
  return Object.fromEntries(
    Object.entries(driver).map(([name, value]) =>
      typeof value !== 'function'
        ? [name, value]
        : [
            name,
            async function (...args) {
              // Before as well as after: not every change comes through here.
              // A model reporting its download reaches the app directly, and a
              // reader that did not wait first would be reading the page as it
              // was before that landed.
              await settled();
              const answer = await value.apply(this, args);
              await settled();
              return answer;
            },
          ],
    ),
  );
}

/**
 * An app whose contents already reads exactly these recipes, top to bottom —
 * the mirror of Gherkin's `Given the contents reads:`. Built through the box, so
 * the setup is the same path Theo takes; newest-first means writing in reverse.
 */
export async function openAppWithContents(...names) {
  const app = await openApp();
  for (const name of [...names].reverse()) await app.writeDown(name);
  return app;
}

/** The stored form of an old bare list, for tests that seed localStorage directly. */
export const storedList = (...todos) => JSON.stringify(todos);

/** The stored form of the 0003 notepads key. */
export const storedNotepads = (notepads, openId) => JSON.stringify({ notepads, openId });

/** The stored form of the current key. */
export const storedBooks = (books, openId) => JSON.stringify({ books, openId });

/**
 * A stand-in for the browser's model.
 *
 * Never a real one: the pipeline runs in jsdom, which has none, and asserting
 * what an LLM says is not the app's promise to keep. What the rules check is
 * what the app does with an answer. See specs/features/suggesting/spec.md.
 */
/**
 * A drafted line and the place it asked for. Pass a nonsense index, or none, to
 * exercise a model that gives no usable place.
 */
export const at = (index, text) => ({ index, text });

/** A drafted change to the line already sitting at `index`. */
export const change = (index, text) => ({ index, text, kind: 'change' });

/**
 * A drafted removal of the line at `index`. The text is passed for the sake of
 * a readable example — the index is what the app acts on.
 */
export const remove = (index, text) => ({ index, text, kind: 'remove' });

/** Turn a plain string into a line that asked for the place it was written in. */
const placed = (lines) =>
  lines.map((line, index) => (typeof line === 'string' ? { text: line, index } : line));

/**
 * A drafted recipe. Plain strings take the places they are written in, which is
 * what most rules want; use `at(index, text)` where the place is the point.
 */
export const drafts = (ingredients = [], steps = []) => ({
  ingredients: placed(ingredients),
  steps: placed(steps),
});

export function fakeModel({
  state = 'available',
  drafts = { ingredients: [], steps: [] },
  fails = false,
  cannotSay = false,
  silent = false,
  holds = false,
  fetchFails = false,
  rubbish = false,
} = {}) {
  const never = () => new Promise(() => {});
  const gaveUp = () => Promise.reject(new Error('the model gave up'));

  // A fetch the test drives: `reaches` reports progress, `arrives` finishes it.
  let report = null;
  let finish = null;
  // A draft the test drives, for what happens while one is still out.
  let answer = null;

  // The model answers in JSON, because that is what the real one is asked for
  // and what the app has to read back.
  const session = () => ({
    prompt: () => {
      if (fails) return gaveUp();
      if (silent) return never();
      if (holds) {
        return new Promise((resolve) => {
          answer = () => resolve(JSON.stringify(drafts));
        });
      }
      // An answer that is not two lists of lines: the shape the app has to
      // survive, rather than a refusal it can report.
      if (rubbish) return Promise.resolve('sorry, I only know pancakes');
      return Promise.resolve(JSON.stringify(drafts));
    },
    destroy: () => {},
  });

  const scope = {
    LanguageModel: {
      availability: () => (cannotSay ? gaveUp() : Promise.resolve(state)),
      create: ({ monitor } = {}) => {
        // Only a fetch is watched; a draft opens a session and asks its one
        // question. Which one this is, is which one the app asked for.
        if (!monitor) return Promise.resolve(session());
        monitor({
          addEventListener: (_event, listen) => {
            report = listen;
          },
        });
        if (fetchFails) return gaveUp();
        return new Promise((resolve) => {
          finish = () => resolve(session());
        });
      },
    },
  };

  return Object.assign(createModel(scope), {
    /** Let a held draft come back. */
    answers: () => answer?.(),

    /** Drive the download from the test. */
    reaches: (loaded) => report?.({ loaded }),
    arrives: () => finish?.(),
  });
}
