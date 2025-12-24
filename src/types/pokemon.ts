export interface PokemonListItem {
    name: string
    url: string
}

export interface PokemonDetails {
    name: string
    weight: number
    imageUrl: string
    types: string[]
    sprites?: any
}

export interface PokemonListResponse {
    count: number
    next: string | null
    previous: string | null
    results: PokemonListItem[]
}
