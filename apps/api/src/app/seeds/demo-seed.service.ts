import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common'
import { InjectModel } from '@nestjs/mongoose'
import * as argon2 from 'argon2'
import { randomBytes } from 'node:crypto'
import type { Model } from 'mongoose'

import { Guide } from '../guides/schema/guide.schema'
import { User } from '../users/schema/user.schema'
import { createDemoGuides } from './demo-guides.data'

const DEMO_AUTHOR = {
  username: 'summoners-helper-demo',
  email: 'demo-author@summoners-helper.invalid',
} as const

@Injectable()
export class DemoSeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(DemoSeedService.name)

  constructor(
    @InjectModel(Guide.name) private readonly guideModel: Model<Guide>,
    @InjectModel(User.name) private readonly userModel: Model<User>,
  ) {}

  async onApplicationBootstrap(): Promise<void> {
    // Defense in depth: the module is also conditionally imported by AppModule.
    if (process.env.NODE_ENV !== 'development' || process.env.SEED_DEMO_DATA !== 'true') {
      return
    }

    try {
      await this.seed()
    } catch (error) {
      const message = error instanceof Error ? (error.stack ?? error.message) : String(error)
      this.logger.error('Falha ao inserir os dados de demonstração.', message)
      throw error
    }
  }

  private async seed(): Promise<void> {
    const author = await this.getOrCreateDemoAuthor()
    const patchVersion = process.env.DDRAGON_VERSION?.trim() || '16.23.1'
    const guides = createDemoGuides(patchVersion)

    for (const guide of guides) {
      await this.guideModel
        .updateOne(
          { createdBy: author._id, title: guide.title },
          {
            $set: {
              ...guide,
              blocked: false,
            },
            $setOnInsert: {
              createdAt: new Date(),
            },
          },
          { upsert: true, setDefaultsOnInsert: true },
        )
        .exec()
    }

    this.logger.log(`Seed concluído: ${guides.length} guias de demonstração (${patchVersion}).`)
  }

  private async getOrCreateDemoAuthor() {
    const existingAuthor = await this.userModel
      .findOne({ email: DEMO_AUTHOR.email })
      .select('_id')
      .exec()

    if (existingAuthor) {
      return existingAuthor
    }

    // A senha aleatória nunca é persistida em texto puro nem exibida nos logs.
    // A conta serve apenas como referência de autoria dos guias de demonstração.
    const password = await argon2.hash(randomBytes(48).toString('hex'))

    return this.userModel
      .findOneAndUpdate(
        { email: DEMO_AUTHOR.email },
        {
          $setOnInsert: {
            ...DEMO_AUTHOR,
            password,
            isSystemAdmin: false,
          },
        },
        { upsert: true, new: true, setDefaultsOnInsert: true },
      )
      .select('_id')
      .exec()
      .then((author) => {
        if (!author) {
          throw new Error('Não foi possível criar o usuário autor dos guias de demonstração.')
        }
        return author
      })
  }
}
