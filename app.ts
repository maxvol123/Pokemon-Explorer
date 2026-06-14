interface PokemonType{
    slot: number,
    type: {
        name: string,
        url: string
      }
}
interface PokemonListResponse{
    results: PokemonSmallInfo[]
}
interface PokemonSmallInfo{
    name: string
    url: string
}

interface PokemonFullInfo{
    name: string
    height: number
    weight: number
    types: PokemonType[],
}
type HistoryEntry =
| {
    method: "getPokemonsList"
    date: Date
    fromCache: boolean;
} | {
    method: "getPokemonFullInfo"
    pokemonName: string
    date: Date
    fromCache: boolean;
}
function handleError(partOfCode: string, error?: unknown):null {
    console.error(`Error in ${partOfCode} `, error);
    return null
}
class PokemonExplorer {
    private pokemonCache = new Map<string, PokemonFullInfo>();
    private listCache = new Map<string, PokemonListResponse>();
    private requestHistory: HistoryEntry[] = [];

    private pushInHistory(entry: HistoryEntry) {
            this.requestHistory.push(entry)        
    }
    private addInCache(info: PokemonFullInfo){
        this.pokemonCache.set(info.name, info)
    }
    private getFromCache(name:string): PokemonFullInfo | null {
        return this.pokemonCache.get(name) ?? null
     }
     getHistory(){
        return this.requestHistory
     }
     async getMany(names: string[]):Promise<(PokemonFullInfo | null)[]>{
        const promises = names.map(name => this.getPokemonFullInfo(name));
        return await Promise.all(promises);
     }
    async getPokemonsList():Promise<PokemonListResponse | null> { 
        const cached = this.listCache.get("list")
        if (cached) {
            this.pushInHistory({method: "getPokemonsList", date: new Date(), fromCache: true})
            return cached
        }
        try {

            const response = await fetch("https://pokeapi.co/api/v2/pokemon/")
            if (response.ok) {
                const list:PokemonListResponse = await response.json();
                this.pushInHistory({method: "getPokemonsList", date: new Date(), fromCache: false})
                this.listCache.set("list", list)
                return list
            }else{
           return handleError("getPokemonsList")
            }
        } catch (error) {
            return handleError("getPokemonsList", error)
        }
    }

    async getPokemonFullInfo(name: string): Promise<PokemonFullInfo | null>{
            const cached = this.getFromCache(name)
            if (cached) {
                this.pushInHistory({method: 'getPokemonFullInfo', pokemonName: name, date: new Date(), fromCache: true})
                return cached
            }

        try {
            
            const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            if (response.ok) {
                const info:PokemonFullInfo = await response.json();
                this.pushInHistory({method: 'getPokemonFullInfo', pokemonName: name, date: new Date(), fromCache: false})
                this.addInCache(info)
                return info
            }else{
            return handleError(`getPokemonFullInfo with name: ${name}`)
        }
        } catch (error) {
            return handleError("getPokemonFullInfo", error)
        }
    }
}
const explorer = new PokemonExplorer()




await explorer.getMany(["pikachu", "random"])
await explorer.getPokemonsList()
await explorer.getPokemonsList()
console.log(explorer.getHistory());
