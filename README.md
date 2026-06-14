# Pokemon Explorer

TypeScript class for fetching Pokemon data from PokeAPI with in-memory caching and request history.

## Features
- Fetch full Pokemon info by name
- Fetch list of all Pokemon
- Parallel batch loading via `Promise.all`
- In-memory caching (no repeated API calls for same Pokemon)
- Request history tracking with cache hit/miss info
- Full TypeScript types

## Stack
- TypeScript
- PokeAPI (https://pokeapi.co)
- Node.js

## Setup

```bash
npm install
npx ts-node index.ts
```

## Usage

```typescript
const explorer = new PokemonExplorer();

// Fetch single Pokemon
const pikachu = await explorer.getPokemonFullInfo('pikachu');

// Fetch multiple Pokemon in parallel
const team = await explorer.getMany(['pikachu', 'charizard', 'bulbasaur']);

// Get list of all Pokemon
const list = await explorer.getPokemonsList();

// Check request history
console.log(explorer.getHistory());
```

## Concepts demonstrated

- TypeScript classes with private fields
- Generic Map for type-safe caching
- Discriminated unions for history entries
- Parallel async operations via Promise.all
- Error handling with null returns
- Early return pattern for cache hits

## Author
maxvol123