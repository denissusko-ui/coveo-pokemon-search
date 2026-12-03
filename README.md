# Coveo Pokémon Search

Search page for [pokemondb.net](https://pokemondb.net), built with Coveo Atomic as part of the Coveo Pokémon challenge.

## Live demo

https://coveo-pokemon-denis.netlify.app

## Features

- Full-text search across 1,025 Pokémon
- Facet by **Type** (multi-value: a Pokémon can have two types)
- Facet by **Generation** (1 to 9)
- Picture, Pokédex number and types on every result

## Coveo configuration

**Source:** Web source, start URL `https://pokemondb.net/pokedex/national`.
Only Pokémon pages are indexed, using one inclusion rule:
`^https://pokemondb\.net/pokedex/[a-z0-9-]+$`
(plus exclusions for `/pokedex/all` and `/pokedex/shiny`).

**Web scraping (XPath):** the data comes from the intro sentence and meta tags of each page.

| Field | Type | Used for |
|---|---|---|
| `pokemontype` | Multi-value facet | Type facet |
| `pokemongeneration` | Facet, sortable | Generation facet |
| `pokemonimage` | Displayable | Picture in results |
| `pokedexnumber` | Sortable, displayable | `#0025` in results |

Each field is filled by a mapping rule `%[fieldname]` on the source.

**API key:** anonymous, search-only key, locked to search hub `PokemonSearch`.
It can only run searches and can't read or change any settings, so it is safe in public front-end code.

## Run locally

Requires Node.js.

```
npm install
npm run dev
```

Then open http://localhost:5173

## Project files

- `index.html`: page layout, facets and result template (Atomic components)
- `src/main.js`: connection to the Coveo organization (org ID, API key, search hub)
- `src/style.css`: styling

## Built with

Coveo Atomic, Vite, Netlify