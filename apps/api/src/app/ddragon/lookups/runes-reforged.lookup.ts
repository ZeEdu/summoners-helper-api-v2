import { RunesReforgedDataDragon, RunesReforgedSlots } from '../dto/runes-reforged-data.dragon'

const ptRunesJSON: RunesReforgedDataDragon[] = require(
  `../../../assets/ddragon/pt_BR/runesReforged.json`,
)
const enRunesJSON: RunesReforgedDataDragon[] = require(
  `../../../assets/ddragon/en_US/runesReforged.json`,
)

function flattener(json: RunesReforgedDataDragon[]) {
  return json.map((rune) => rune.slots.map((slot) => slot.runes.map((rune) => rune))).flat(2)
}

function reducer(runes: RunesReforgedSlots[] | RunesReforgedDataDragon[]) {
  return runes.reduce(
    (previousValue, currentValue) => ({
      ...previousValue,
      [currentValue.id]: currentValue,
    }),
    {} as any,
  )
}

const MAIN_RUNES = {
  pt: reducer(ptRunesJSON),
  en: reducer(enRunesJSON),
}

const RUNE_SLOTS = {
  pt: flattener(ptRunesJSON),
  en: flattener(enRunesJSON),
}

function getMainRuneById(runeId: number, locale: 'pt' | 'en') {
  return MAIN_RUNES[locale][runeId]
}
function getRuneSlotById(runeSlotId: number, locale: 'pt' | 'en') {
  return RUNE_SLOTS[locale][runeSlotId]
}

export const RunesLookup = { getMainRuneById, getRuneSlotById }
