import {defineCustomElements} from '@coveo/atomic/loader';
import '@coveo/atomic/themes/coveo.css';
import {buildSearchEngine, loadAdvancedSearchQueryActions} from '@coveo/headless';

defineCustomElements();

// 1. Read which Pokemon to show from the address bar: detail.html?uri=https://pokemondb.net/pokedex/pikachu
const uri = new URLSearchParams(window.location.search).get('uri');

// 2. Same connection as the search page (same org, same public search key, same search hub).
const engine = buildSearchEngine({
  configuration: {
    organizationId: 'edunfqr1wbcvoorg',
    accessToken: 'xxbead9826-0139-4f92-9be3-b6817d2bf995',
    search: {
      searchHub: 'PokemonSearch',
    },
  },
});

// 3. Hidden filter: only the one item whose address (@uri) is exactly this page.
const {updateAdvancedSearchQueries} = loadAdvancedSearchQueryActions(engine);
engine.dispatch(updateAdvancedSearchQueries({aq: `@uri=="${uri}"`}));

const searchInterface = document.querySelector('atomic-search-interface');
await customElements.whenDefined('atomic-search-interface');
await searchInterface.initializeWithSearchEngine(engine);
searchInterface.executeFirstSearch();