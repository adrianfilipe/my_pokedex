import type { Pokemon } from './types';
import { TYPE_COLORS } from './constants';

/**
 * Extracts unique type names from a team of Pokémon.
 * 
 * @param team - Array of Pokémon to extract types from
 * @returns Sorted array of unique type names (deduped)
 */
function extractTeamTypes(team: Pokemon[]): string[] {
  const types = new Set<string>();

  for (const pokemon of team) {
    for (const pokemonType of pokemon.types) {
      types.add(pokemonType.type.name);
    }
  }

  return Array.from(types).sort();
}

/**
 * Adds a Pokémon to a team if it doesn't exceed capacity and isn't a duplicate.
 * 
 * Team constraints:
 * - Maximum 6 Pokémon per team
 * - No duplicate Pokémon (checked by id)
 * 
 * @param team - Current team array
 * @param pokemon - Pokémon to add
 * @returns New team array with Pokémon added, or original team if constraints violated
 */
export function addToTeam(team: Pokemon[], pokemon: Pokemon): Pokemon[] {
  // Check if pokemon already exists in team by id
  if (team.some((p) => p.id === pokemon.id)) {
    return team;
  }

  // Check if team is at capacity (6 pokemon max)
  if (team.length >= 6) {
    return team;
  }

  // Add pokemon to team and return new array
  return [...team, pokemon];
}

/**
 * Removes a Pokémon from a team by id.
 * 
 * @param team - Current team array
 * @param pokemonId - ID of the Pokémon to remove
 * @returns New team array with Pokémon removed, or original team if pokemonId not found
 */
export function removeFromTeam(team: Pokemon[], pokemonId: number): Pokemon[] {
  const filtered = team.filter((p) => p.id !== pokemonId);

  // If nothing was removed, return original team
  if (filtered.length === team.length) {
    return team;
  }

  return filtered;
}

/**
 * Gets the type coverage of a team.
 * 
 * Returns all unique types covered by Pokémon in the team, sorted alphabetically.
 * Handles empty teams, single-type Pokémon, and duplicate types across Pokémon.
 * 
 * @param team - Team of Pokémon
 * @returns Sorted array of unique type names covered by the team
 */
export function getTypeCoverage(team: Pokemon[]): string[] {
  return extractTeamTypes(team);
}

/**
 * Gets the type coverage gaps for a team.
 * 
 * Returns all types from TYPE_COLORS that are not covered by any Pokémon in the team.
 * Useful for identifying which types a team lacks.
 * 
 * @param team - Team of Pokémon
 * @returns Sorted array of type names not covered by the team
 */
export function getCoverageGaps(team: Pokemon[]): string[] {
  const allTypes = Object.keys(TYPE_COLORS);
  const covered = getTypeCoverage(team);

  // Return types not covered by the team, sorted
  const gaps = allTypes.filter((type) => !covered.includes(type));

  return gaps.sort();
}
