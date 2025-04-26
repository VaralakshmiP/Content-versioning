import { Module } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleController } from './article.controller';
import { MongooseModule } from '@nestjs/mongoose';
import { Article, ArticleSchema, Version, VersionSchema } from './entities/article.entity';

@Module({
  imports: [
    MongooseModule.forFeature([{name: Article.name, schema: ArticleSchema},
      {name: Version.name, schema: VersionSchema}
    ])
  ],
  controllers: [ArticleController],
  providers: [ArticleService],
})
export class ArticleModule {}
