import { ChampionsDataDragon } from '../dto/champion.dto'

const enChampionsJSON: ChampionsDataDragon = require(
  `../../../assets/ddragon/en_US/championFull.json`,
)

const ptChampionsJSON: ChampionsDataDragon = require(
  `../../../assets/ddragon/pt_BR/championFull.json`,
)

const JSONS = {
  pt: ptChampionsJSON,
  en: enChampionsJSON,
}

function reducer(json: ChampionsDataDragon) {
  return Object.values(json.data).reduce((previousValue, champion) => {
    const { key, id } = champion
    return {
      ...previousValue,
      ...{ [key]: id, [id]: key },
    }
  }, {})
}

const MAPS: {
  en: { [key: string]: string }
  pt: { [key: string]: string }
} = {
  en: reducer(JSONS.en),
  pt: reducer(JSONS.pt),
}

function getChampionById(championId: number, locale: 'pt' | 'en') {
  const result = MAPS[locale][championId]
  if (!result) {
    throw new Error(`Invalid champ id ${championId}`)
  }

  return (locale === 'pt' ? ptChampionsJSON : enChampionsJSON).data[result]
}

export const ChampionsLookup = {
  getChampionById,
}
