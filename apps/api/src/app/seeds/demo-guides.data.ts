import { AbilityOption } from '@org/contracts'

import type { Guide } from '../guides/schema/guide.schema'

type DemoGuide = Omit<Guide, '_id' | 'createdAt' | 'updatedAt' | 'createdBy'>

type DemoGuideInput = {
  title: string
  champion: string
  role: string
  firstSpell: string
  secondSpell: string
  startingItemId: string
  coreItemIds: string[]
  threat: string
}

const DEMO_TEXT =
  'Este guia foi criado automaticamente para demonstração em ambiente local. As escolhas são ilustrativas, não representam uma recomendação de meta e podem ser substituídas por informações reais.'

const createAbilitiesProgression = (): Guide['abilitiesProgression'] => ({
  // Distribuição estruturalmente válida: A, B e C recebem cinco pontos cada;
  // D recebe os três pontos de ultimate nos níveis 6, 11 e 16.
  l1: AbilityOption.A,
  l2: AbilityOption.B,
  l3: AbilityOption.A,
  l4: AbilityOption.C,
  l5: AbilityOption.A,
  l6: AbilityOption.D,
  l7: AbilityOption.A,
  l8: AbilityOption.A,
  l9: AbilityOption.B,
  l10: AbilityOption.B,
  l11: AbilityOption.D,
  l12: AbilityOption.B,
  l13: AbilityOption.B,
  l14: AbilityOption.C,
  l15: AbilityOption.C,
  l16: AbilityOption.D,
  l17: AbilityOption.C,
  l18: AbilityOption.C,
})

const createItems = (startingItemId: string, coreItemIds: string[]): Guide['items'] => [
  {
    rowName: 'Itens iniciais',
    itemsList: [{ itemId: startingItemId }, { itemId: '2003' }],
    description:
      'Linha inicial de demonstração. Os itens servem para validar a exibição dos ícones e da lista.',
  },
  {
    rowName: 'Botas',
    itemsList: [{ itemId: '1001' }],
    description: 'Item básico de botas usado como placeholder visual.',
  },
  {
    rowName: 'Exemplo de itemização',
    itemsList: coreItemIds.map((itemId) => ({ itemId })),
    description:
      'Itens ilustrativos para preencher a seção. Não representam uma build recomendada.',
  },
]

const createDemoGuide = (input: DemoGuideInput, patchVersion: string): DemoGuide => ({
  title: input.title,
  introduction: DEMO_TEXT,
  champion: input.champion,
  role: input.role,
  patchVersion,

  primaryRune: '8100',
  primaryRuneDescription:
    'Árvore primária de demonstração. A seleção foi mantida consistente para facilitar a validação visual.',
  primarySlots: {
    first: '8112',
    second: '8126',
    third: '8137',
    fourth: '8105',
  },
  secondaryRune: '8300',
  secondaryRuneDescription:
    'Árvore secundária de demonstração. Substitua as escolhas conforme o objetivo do guia.',
  secondarySlots: {
    first: '8304',
    second: '8306',
    third: '8321',
  },

  bonusSlotOne: 'ADAPTIVE',
  bonusSlotTwo: 'MOVEMENT_SPEED',
  bonusSlotThree: 'BASE_HEALTH',
  bonusDescription: 'Atributos bônus ilustrativos para preencher os três espaços da interface.',

  firstSpell: input.firstSpell,
  secondSpell: input.secondSpell,
  spellsDescription:
    'Feitiços de invocador selecionados apenas para demonstração dos campos e ícones.',

  abilitiesProgressionDescription:
    'Progressão estrutural de exemplo usando as opções A, B, C e D aceitas pelo formulário. Ajuste a ordem para cada campeão antes de usar como guia real.',
  abilitiesProgression: createAbilitiesProgression(),

  itemsDescription:
    'As linhas abaixo demonstram a organização de itens iniciais, botas e itemização. Os itens são exemplos e não constituem uma recomendação.',
  items: createItems(input.startingItemId, input.coreItemIds),

  threatsDescription:
    'Confronto ilustrativo para demonstrar a seção de ameaças. A descrição não afirma vantagem ou desvantagem competitiva.',
  threats: [
    {
      threat: input.threat,
      description:
        'Campeão incluído como exemplo visual. Acrescente uma análise específica do confronto ao transformar este placeholder em um guia real.',
    },
  ],
  blocked: false,
})

export const createDemoGuides = (patchVersion: string): DemoGuide[] => [
  createDemoGuide(
    {
      title: 'Demonstração — Garen (Top)',
      champion: 'Garen',
      role: 'TOP_LANE',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerTeleport',
      startingItemId: '1054',
      coreItemIds: ['3071', '3047'],
      threat: 'Darius',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Darius (Top)',
      champion: 'Darius',
      role: 'TOP_LANE',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerTeleport',
      startingItemId: '1054',
      coreItemIds: ['3071', '3111'],
      threat: 'Fiora',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Amumu (Jungle)',
      champion: 'Amumu',
      role: 'JUNGLE',
      firstSpell: 'SummonerSmite',
      secondSpell: 'SummonerFlash',
      startingItemId: '1056',
      coreItemIds: ['3068', '3001'],
      threat: 'LeeSin',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Warwick (Jungle)',
      champion: 'Warwick',
      role: 'JUNGLE',
      firstSpell: 'SummonerSmite',
      secondSpell: 'SummonerFlash',
      startingItemId: '1055',
      coreItemIds: ['3071', '3065'],
      threat: 'Kindred',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Ahri (Mid)',
      champion: 'Ahri',
      role: 'MID_LANE',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerDot',
      startingItemId: '1056',
      coreItemIds: ['3089', '3157'],
      threat: 'Zed',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Annie (Mid)',
      champion: 'Annie',
      role: 'MID_LANE',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerBarrier',
      startingItemId: '1056',
      coreItemIds: ['3089', '3157'],
      threat: 'Syndra',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Ashe (ADC)',
      champion: 'Ashe',
      role: 'ADC',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerHeal',
      startingItemId: '1055',
      coreItemIds: ['3031', '3094'],
      threat: 'Draven',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Jinx (ADC)',
      champion: 'Jinx',
      role: 'ADC',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerHeal',
      startingItemId: '1055',
      coreItemIds: ['3031', '6671'],
      threat: 'Caitlyn',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Leona (Support)',
      champion: 'Leona',
      role: 'SUPPORT',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerExhaust',
      startingItemId: '1054',
      coreItemIds: ['3190', '3001'],
      threat: 'Morgana',
    },
    patchVersion,
  ),
  createDemoGuide(
    {
      title: 'Demonstração — Lulu (Support)',
      champion: 'Lulu',
      role: 'SUPPORT',
      firstSpell: 'SummonerFlash',
      secondSpell: 'SummonerHeal',
      startingItemId: '1056',
      coreItemIds: ['2065', '3504'],
      threat: 'Blitzcrank',
    },
    patchVersion,
  ),
]
