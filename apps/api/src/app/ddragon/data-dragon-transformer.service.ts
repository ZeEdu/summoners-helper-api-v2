import { Injectable, ServiceUnavailableException } from '@nestjs/common'
import { I18nContext, I18nService } from 'nestjs-i18n'

import { UserDtoWithPuuid } from '@org/contracts'

import { I18nTranslations } from '../../generated/i18n.generated'
import { ChampionMastery } from '../riot-api/interfaces/champion-mastery.interface'
import { LeagueEntry } from '../riot-api/interfaces/league-entry.interface'
import { Match } from '../riot-api/interfaces/match.interface'
import { Summoner } from '../riot-api/interfaces/summoner.interface'
import { IChampionMasteryResponse } from '../riot-api/service/riot-api.service'
import { ChampionsLookup } from './lookups/champions.lookup'
import { ItemsLookup } from './lookups/items.lookup'
import { RunesLookup } from './lookups/runes-reforged.lookup'
import { SummonersSpellLookup } from './lookups/summoner-spell.lookup'
import I18nHelpers from '../helpers/i18n.helpers'

@Injectable()
export class DataDragonTransformerService {
  constructor(private i18n: I18nService<I18nTranslations>) {}

  transformChampionsMastery(championMastery: ChampionMastery): IChampionMasteryResponse {
    const locale = I18nHelpers.resolveLanguage(I18nContext.current()?.lang)
    const champion = ChampionsLookup.getChampionById(championMastery.championId, locale)
    return {
      championId: championMastery.championId,
      championLevel: championMastery.championLevel,
      championPoints: championMastery.championPoints,
      lastPlayTime: championMastery.lastPlayTime,
      championPointsSinceLastLevel: championMastery.championPointsSinceLastLevel,
      championPointsUntilNextLevel: championMastery.championPointsUntilNextLevel,
      champion: champion.name,
    }
  }
  transformRankedStatus(entry: LeagueEntry) {
    return {
      queueType: entry.queueType,
      tier: entry.tier,
      rank: entry.rank,
      leaguePoints: entry.leaguePoints,
      wins: entry.wins,
      losses: entry.losses,
      hotStreak: entry.hotStreak,
    }
  }
  transformMatchInfo(
    match: Match,
    puuid: UserDtoWithPuuid['puuid'],
  ): {
    gameDuration: number
    gameMode
    gameType
    kills
    deaths
    assists
    win
    championId
    championName
    teamPosition
    lane
    role
    items
    spells
    mainPerks
    secondaryPerks
  } {
    const locale = I18nHelpers.resolveLanguage(I18nContext.current()?.lang)

    const gameDuration = match.info.gameDuration
    const gameMode = match.info.gameMode
    const gameType = match.info.gameType

    const userFromParticipants = match.info.participants.find(
      (participants) => participants.puuid === puuid,
    )

    if (!userFromParticipants) {
      throw new ServiceUnavailableException(
        this.i18n.t('ddragon.errors.matchInfo.participantNotFound', {
          args: { puuid },
        }),
      )
    }

    const win = userFromParticipants.win
    const championId = userFromParticipants.championId
    const champion = ChampionsLookup.getChampionById(championId, locale)
    const championName = champion.name

    const lane = userFromParticipants.lane
    const teamPosition = userFromParticipants.teamPosition
    const role = userFromParticipants.role

    const kills = userFromParticipants.kills
    const deaths = userFromParticipants.deaths
    const assists = userFromParticipants.assists

    const spellsIds = [userFromParticipants.summoner1Id, userFromParticipants.summoner2Id]
    const spells = spellsIds.map((id) => SummonersSpellLookup.getSummonerSpellById(id, locale))

    const mainPerksIds = {
      style: userFromParticipants.perks.styles[0].style,
      slots: userFromParticipants.perks.styles[0].selections.map((selection) => selection.perk),
    }

    const mainPerks = {
      style: RunesLookup.getMainRuneById(mainPerksIds.style, locale),
      slots: mainPerksIds.slots.map((id) => RunesLookup.getRuneSlotById(id, locale)),
    }

    const secondaryPerksIds = {
      style: userFromParticipants.perks.styles[1].style,
      slots: userFromParticipants.perks.styles[1].selections.map((selection) => selection.perk),
    }

    const secondaryPerks = {
      style: RunesLookup.getMainRuneById(secondaryPerksIds.style, locale),
      slots: secondaryPerksIds.slots.map((id) => RunesLookup.getRuneSlotById(id, locale)),
    }

    const itemsId = [
      userFromParticipants.item0,
      userFromParticipants.item1,
      userFromParticipants.item2,
      userFromParticipants.item3,
      userFromParticipants.item4,
      userFromParticipants.item5,
      userFromParticipants.item6,
    ]

    const items = itemsId
      .filter((item) => item > 0)
      .map((id) => ItemsLookup.getItemById(id, locale))

    return {
      gameDuration,
      gameMode,
      gameType,
      kills,
      deaths,
      assists,
      win,
      championId,
      championName,
      teamPosition,
      lane,
      role,
      items,
      spells,
      mainPerks,
      secondaryPerks,
    }
  }
  transformSummoner(summoner: Summoner): {
    profileIconId: Summoner['profileIconId']
    revisionDate: Summoner['revisionDate']
    summonerLevel: Summoner['summonerLevel']
  } {
    return {
      profileIconId: summoner.profileIconId,
      revisionDate: summoner.revisionDate,
      summonerLevel: summoner.summonerLevel,
    }
  }
}
