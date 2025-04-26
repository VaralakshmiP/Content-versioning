import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ArticleDto, ReviewArticleDto, VersionDto } from './dto/article.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Article, ArticleDocument, Version, VersionDocument } from './entities/article.entity';
import * as bcrypt from "bcryptjs";
import { Model, Types } from 'mongoose';

@Injectable()
export class ArticleService {
  constructor(@InjectModel(Article.name) private readonly articleModel: Model<ArticleDocument>,
  @InjectModel(Version.name) private readonly versionModel: Model<VersionDocument>
) { }
  async create(article: ArticleDto) {
    const createArticle = new this.articleModel({...article, status: 'draft',
      editorComment: ''});
    await createArticle.save();

    // Create a first draft version
    const firstVersion = new this.versionModel({
      articleId: createArticle._id,
      versionNumber: 1,
      content: article.content,
      savedAt: new Date(),
      savedBy: article.author
    });
  
    await firstVersion.save();
    return { message: 'Article created successfully', article: createArticle };

  }

  findAll() {
    return this.articleModel.find().exec();
  }

  async editArticle(articleId: string, body: ArticleDto) {
    const article = await this.articleModel.findById(articleId);
    if (!article) throw new NotFoundException('Article not found');
  
    if (article.status !== 'draft') {
      throw new BadRequestException('Only draft articles can be edited.');
    }
  
    // Apply updates
    const newContent = body.content || article.content;
    const newTitle = body.title || article.title;
  
    article.title = newTitle;
    article.content = newContent;
    await article.save();
  
    // Get latest version number
    const latestVersion = await this.versionModel
      .find({ articleId })
      .sort({ versionNumber: -1 })
      .limit(1);
  
    const nextVersionNumber = latestVersion.length > 0 ? latestVersion[0].versionNumber + 1 : 1;
  
    // Create a new version snapshot
    const newVersion = new this.versionModel({
      articleId: article._id,
      versionNumber: nextVersionNumber,
      content: newContent,
      savedAt: new Date(),
      savedBy: article.author,
    });
  
    await newVersion.save();
  
    return {
      message: 'Article updated and new draft version saved.',
      article,
      version: newVersion,
    };
  }  

  async submitArticle(id: string) {
    const article = await this.articleModel.findById(id);
    if (!article) throw new NotFoundException('Article not found');

    article.status = 'submitted';
    await article.save();

    return { message: 'Article submitted successfully', article };
  }

  async saveDraft(articleId: string, body: VersionDto) {
    const article = await this.articleModel.findById(articleId);
    if (!article) throw new NotFoundException('Article not found');

    const versionCount = await this.versionModel.countDocuments({
      articleId: new Types.ObjectId(articleId),
    });

    const newVersion = new this.versionModel({
      articleId,
      versionNumber: versionCount + 1,
      content: body.content,
      savedAt: new Date(),
      savedBy: body.savedBy,
    });

    await newVersion.save();

    // Optionally update main article's content as current draft
    article.content = body.content;
    await article.save();

    return { message: 'Draft saved successfully', version: newVersion };
  }

  async getVersions(articleId: string) {
    const versions = await this.versionModel
      .find({ articleId: new Types.ObjectId(articleId) })
      .sort({ versionNumber: -1 });

    return versions;
  }

  async rollbackArticle(articleId: string, versionNumber: number) {
    const article = await this.articleModel.findById(articleId);
    if (!article) throw new NotFoundException('Article not found');

    const version = await this.versionModel.findOne({
      articleId: new Types.ObjectId(articleId),
      versionNumber: versionNumber,
    });

    if (!version) {
      throw new NotFoundException('Version not found');
    }

    // Overwrite the current draft with selected version's content
    article.content = version.content;
    await article.save();

    return { message: 'Article rolled back to selected version successfully' };
  }

  async reviewArticle(articleId: string, review: ReviewArticleDto) {
    const article = await this.articleModel.findById(articleId);
    if (!article) throw new NotFoundException('Article not found');
  
    if (article.status !== 'submitted') {
      throw new BadRequestException('Only submitted can be reviewed.');
    }
  
    // Update the status and editor comment
    article.status = review.status; // 'approved' or 'rejected'
    article.editorComment = review.editorComment;
  
    await article.save();
  
    return { message: `Article has been ${review.status}`, article };
  }  

}
