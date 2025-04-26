import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { ArticleService } from './article.service';
import { ArticleDto, ReviewArticleDto, VersionDto } from './dto/article.dto';
import { JwtAuthGuard } from 'src/auth/auth.guard';
import { Roles, RolesGuard } from 'src/auth/roles.guard';

@Controller('articles')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ArticleController {
  constructor(private readonly articleService: ArticleService) {}

  @Post()
  @Roles('freelancer')
  async create(@Body() article: ArticleDto) {
    return await this.articleService.create(article);
  }

  @Get()
  @Roles('freelancer', 'admin', 'editor')
  findAll() {
    return this.articleService.findAll();
  }

  // @Get(':id')
  // findOne(@Param('id') id: string) {
  //   return this.articleService.findOne(+id);
  // }

  @Patch(':id')
  @Roles('freelancer')
  update(@Param('id') id: string, @Body() article: ArticleDto) {
    return this.articleService.editArticle(id.toString(), article);
  }

  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.articleService.remove(+id);
  // }

  @Patch('submit/:id')
  @Roles('freelancer')
  async submitArticle(@Param('id') id: string) {
    return this.articleService.submitArticle(id);
  }

  @Post('save-draft/:id')
  @Roles('freelancer')
  async saveDraft(
    @Param('id') articleId: string,
    @Body() draft: VersionDto,
  ) {
    return this.articleService.saveDraft(articleId, draft);
  }

  @Get(':id/versions')
  @Roles('freelancer')
  async getVersions(@Param('id') articleId: string) {
    return this.articleService.getVersions(articleId);
  }

  @Patch(':id/rollback')
  @Roles('freelancer')
  async rollbackArticle(
    @Param('id') articleId: string,
    @Body('versionNumber') versionNumber: number,
  ) {
    return this.articleService.rollbackArticle(articleId, versionNumber);
  }

  @Patch('review/:id')
  @Roles('editor')
  async reviewArticle(
    @Param('id') articleId: string,
    @Body() review: ReviewArticleDto,
  ) {
    return this.articleService.reviewArticle(articleId, review);
  }
  
}
