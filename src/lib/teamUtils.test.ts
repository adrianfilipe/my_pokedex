import { TYPE_COLORS } from './constants';
import type { Pokemon } from './types';
import { addToTeam, getCoverageGaps, getTypeCoverage, removeFromTeam } from './teamUtils';

const makePokemon = (id: number, name: string, types: string[]): Pokemon => ({
  id,
  name,
  height: 10,
  weight: 100,
  base_experience: 64,
  types: types.map((type, index) => ({
    slot: index + 1,
    type: { name: type, url: `https://example.test/${type}` },
  })),
  stats: [],
  abilities: [],
  sprites: {
    front_default: null,
    front_shiny: null,
    back_default: null,
    other: {
      'official-artwork': {
        front_default: null,
        front_shiny: null,
      },
    },
  },
});

describe('teamUtils', () => {
  describe('addToTeam', () => {
    it('adds a new Pokémon to an empty team', () => {
      const charmander = makePokemon(4, 'charmander', ['fire']);
      const team = addToTeam([], charmander);

      expect(team).toHaveLength(1);
      expect(team[0]).toEqual(charmander);
    });

    it('adds a new Pokémon to a non-full team', () => {
      const bulbasaur = makePokemon(1, 'bulbasaur', ['grass', 'poison']);
      const charmander = makePokemon(4, 'charmander', ['fire']);
      const squirtle = makePokemon(7, 'squirtle', ['water']);

      let team = addToTeam([], bulbasaur);
      team = addToTeam(team, charmander);
      team = addToTeam(team, squirtle);

      expect(team).toHaveLength(3);
      expect(team).toContainEqual(bulbasaur);
      expect(team).toContainEqual(charmander);
      expect(team).toContainEqual(squirtle);
    });

    it('rejects duplicate Pokémon by id', () => {
      const charmander = makePokemon(4, 'charmander', ['fire']);
      const charmanderDuplicate = makePokemon(4, 'charmander', ['fire']);

      const team = addToTeam([], charmander);
      const result = addToTeam(team, charmanderDuplicate);

      expect(result).toHaveLength(1);
      expect(result).toEqual(team);
    });

    it('does not exceed the six-Pokémon team limit', () => {
      const team = Array.from({ length: 6 }, (_, index) =>
        makePokemon(index + 1, `pokemon-${index + 1}`, ['normal'])
      );

      const result = addToTeam(team, makePokemon(99, 'mew', ['psychic']));

      expect(result).toHaveLength(6);
      expect(result.some((pokemon) => pokemon.id === 99)).toBe(false);
    });

    it('maintains insertion order when adding Pokémon', () => {
      const first = makePokemon(1, 'bulbasaur', ['grass']);
      const second = makePokemon(4, 'charmander', ['fire']);
      const third = makePokemon(7, 'squirtle', ['water']);

      let team = addToTeam([], first);
      team = addToTeam(team, second);
      team = addToTeam(team, third);

      expect(team[0].id).toBe(1);
      expect(team[1].id).toBe(4);
      expect(team[2].id).toBe(7);
    });
  });

  describe('removeFromTeam', () => {
    it('removes the Pokémon with the matching id from a team of two', () => {
      const bulbasaur = makePokemon(1, 'bulbasaur', ['grass']);
      const charmander = makePokemon(4, 'charmander', ['fire']);
      const team = [bulbasaur, charmander];

      const result = removeFromTeam(team, 4);

      expect(result).toHaveLength(1);
      expect(result[0]).toEqual(bulbasaur);
    });

    it('removes the Pokémon with the matching id from a larger team', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass']),
        makePokemon(4, 'charmander', ['fire']),
        makePokemon(7, 'squirtle', ['water']),
        makePokemon(25, 'pikachu', ['electric']),
      ];

      const result = removeFromTeam(team, 7);

      expect(result).toHaveLength(3);
      expect(result).not.toContainEqual(makePokemon(7, 'squirtle', ['water']));
      expect(result[0].id).toBe(1);
      expect(result[1].id).toBe(4);
      expect(result[2].id).toBe(25);
    });

    it('returns the original team when the Pokémon id is not present', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass']),
        makePokemon(4, 'charmander', ['fire']),
      ];

      const result = removeFromTeam(team, 999);

      expect(result).toEqual(team);
    });

    it('handles removing from an empty team', () => {
      const result = removeFromTeam([], 1);

      expect(result).toEqual([]);
    });

    it('removes the only Pokémon in a single-member team', () => {
      const team = [makePokemon(1, 'bulbasaur', ['grass'])];

      const result = removeFromTeam(team, 1);

      expect(result).toEqual([]);
    });
  });

  describe('getTypeCoverage', () => {
    it('returns an empty array for an empty team', () => {
      expect(getTypeCoverage([])).toEqual([]);
    });

    it('returns the single type of a single-member team', () => {
      const team = [makePokemon(4, 'charmander', ['fire'])];

      expect(getTypeCoverage(team)).toEqual(['fire']);
    });

    it('returns all unique types from a team with single-type Pokémon', () => {
      const team = [
        makePokemon(4, 'charmander', ['fire']),
        makePokemon(25, 'pikachu', ['electric']),
        makePokemon(1, 'bulbasaur', ['grass']),
      ];

      const coverage = getTypeCoverage(team);

      expect(coverage.sort()).toEqual(['fire', 'electric', 'grass'].sort());
      expect(coverage).toHaveLength(3);
    });

    it('returns unique types from a team with dual-type Pokémon', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass', 'poison']),
        makePokemon(4, 'charmander', ['fire']),
        makePokemon(25, 'pikachu', ['electric']),
      ];

      const coverage = getTypeCoverage(team);

      expect(coverage.sort()).toEqual(['grass', 'poison', 'fire', 'electric'].sort());
      expect(coverage).toHaveLength(4);
    });

    it('deduplicates overlapping types across multiple Pokémon', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass', 'poison']),
        makePokemon(69, 'bellsprout', ['grass', 'poison']),
        makePokemon(4, 'charmander', ['fire']),
      ];

      const coverage = getTypeCoverage(team);

      expect(coverage.sort()).toEqual(['grass', 'poison', 'fire'].sort());
      expect(coverage).toHaveLength(3);
    });

    it('returns types in a predictable format (lowercase strings)', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass', 'poison']),
        makePokemon(4, 'charmander', ['fire']),
      ];

      const coverage = getTypeCoverage(team);

      coverage.forEach((type) => {
        expect(type).toBe(type.toLowerCase());
        expect(typeof type).toBe('string');
      });
    });
  });

  describe('getCoverageGaps', () => {
    it('returns the full type list for an empty team', () => {
      const gaps = getCoverageGaps([]);

      expect(gaps.sort()).toEqual(Object.keys(TYPE_COLORS).sort());
      expect(gaps).toHaveLength(Object.keys(TYPE_COLORS).length);
    });

    it('returns types not covered by a team with partial coverage', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass', 'poison']),
        makePokemon(4, 'charmander', ['fire']),
      ];

      const covered = getTypeCoverage(team);
      const gaps = getCoverageGaps(team);
      const expectedGaps = Object.keys(TYPE_COLORS).filter((type) => !covered.includes(type));

      expect(gaps.sort()).toEqual(expectedGaps.sort());
    });

    it('returns an empty array when team covers all types', () => {
      const team = [
        makePokemon(1, 'bulbasaur', ['grass', 'poison']),
        makePokemon(4, 'charmander', ['fire']),
        makePokemon(7, 'squirtle', ['water']),
        makePokemon(25, 'pikachu', ['electric']),
        makePokemon(39, 'jigglypuff', ['normal', 'fairy']),
        makePokemon(86, 'seel', ['water', 'ice']),
      ];

      // Manually ensure coverage of all types
      const allTeamTypes = team.flatMap((p) =>
        p.types.map((t) => t.type.name)
      );
      const allTypes = Object.keys(TYPE_COLORS);
      const coveredByTeam = Array.from(new Set(allTeamTypes));

      // For this test, we artificially create perfect coverage
      const perfectTeam = [
        makePokemon(1, 'bulbasaur', Object.keys(TYPE_COLORS)),
      ];

      const gaps = getCoverageGaps(perfectTeam);

      expect(gaps).toEqual([]);
    });

    it('returns gaps that exist in the TYPE_COLORS constant', () => {
      const team = [makePokemon(4, 'charmander', ['fire'])];

      const gaps = getCoverageGaps(team);

      gaps.forEach((type) => {
        expect(Object.keys(TYPE_COLORS)).toContain(type);
      });
    });

    it('returns gaps with correct count when team has single type', () => {
      const team = [makePokemon(4, 'charmander', ['fire'])];

      const gaps = getCoverageGaps(team);
      const expectedCount = Object.keys(TYPE_COLORS).length - 1; // All types except fire

      expect(gaps).toHaveLength(expectedCount);
      expect(gaps).not.toContain('fire');
    });
  });
});
