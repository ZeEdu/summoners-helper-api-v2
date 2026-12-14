import { Module } from '@nestjs/common'
import { MongooseModule } from '@nestjs/mongoose'

import { Guide, GuideSchema } from '../guides/schema/guide.schema'
import { User, UserSchema } from '../users/schema/user.schema'
import { DemoSeedService } from './demo-seed.service'

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Guide.name, schema: GuideSchema },
      { name: User.name, schema: UserSchema },
    ]),
  ],
  providers: [DemoSeedService],
})
export class DemoSeedModule {}
