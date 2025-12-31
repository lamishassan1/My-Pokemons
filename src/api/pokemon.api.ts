import type { PokemonDetails } from '../types/pokemon'

export async function fetchPokemonDetails(
    url: string
): Promise<PokemonDetails> {
    const response = await fetch(url)
    if (!response.ok) {
        throw new Error('Failed to fetch pokemon details')
    }

    const data = await response.json()

    const { name, weight, base_experience, sprites, types} = data

    return {
        name,
        weight,
        base_experience,
        imageUrl:
            sprites?.other?.['official-artwork']?.front_default ??
            sprites?.front_default ??
            '', 
        BackURL:
        sprites?.other?.['showdown']?.back_default ??
        sprites?.back_default ?? '',
        types: types.map((t: any) => t.type.name),

    }
}
