import { SummonerSpellDataDragon } from '../dto/spell.dto'

const ptSummonerSpellsJSON: SummonerSpellDataDragon = require(
  `../../../assets/ddragon/pt_BR/summoner.json`,
)
const enSummonerSpellsJSON: SummonerSpellDataDragon = require(
  `../../../assets/ddragon/en_US/summoner.json`,
)

const JSON = {
  pt: ptSummonerSpellsJSON,
  en: enSummonerSpellsJSON,
}

function reducer(json: SummonerSpellDataDragon) {
  return Object.values(json.data).reduce((previousValue, currentValue) => {
    return {
      ...previousValue,
      ...{
        [currentValue.key]: currentValue.id,
        [currentValue.id]: currentValue.key,
      },
    }
  }, {} as any)
}

const SUMMONER_SPELL_MAP = {
  pt: reducer(ptSummonerSpellsJSON),
  en: reducer(enSummonerSpellsJSON),
}

function getSummonerSpellById(spellId: number, locale: 'pt' | 'en') {
  const spellFromMap = SUMMONER_SPELL_MAP[locale][spellId]
  return JSON[locale].data[spellFromMap]
}

export const SummonersSpellLookup = {
  getSummonerSpellById,
}
