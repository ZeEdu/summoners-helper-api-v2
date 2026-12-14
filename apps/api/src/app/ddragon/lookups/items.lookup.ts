import { ItemsDataDragon } from '../dto/item.dto'

const ptItemsJSON: ItemsDataDragon = require(`../../../assets/ddragon/pt_BR/item.json`)
const enItemsJSON: ItemsDataDragon = require(`../../../assets/ddragon/en_US/item.json`)

const JSON = {
  pt: ptItemsJSON,
  en: enItemsJSON,
}

function getItemById(itemId: number, locale: 'pt' | 'en') {
  return JSON[locale]['data'][itemId]
}

export const ItemsLookup = { getItemById }
