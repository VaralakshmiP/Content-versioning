import { IsDate, IsIn, IsMongoId, IsNotEmpty, IsNumber, IsString } from "class-validator"

export class ArticleDto {
    @IsNotEmpty()
    _id: string;

    @IsNotEmpty()
    title: string;

    @IsNotEmpty()
    content: string;

    @IsNotEmpty()
    @IsMongoId()
    author: string;

    @IsNotEmpty()
    status: 'draft' | 'submitted' | 'under_review' | 'published' | 'rejected';
    
    @IsNotEmpty()
    editorComment: string;
}

export class VersionDto {
    @IsNotEmpty()
    _id: string;
  
    @IsNotEmpty()
    @IsMongoId()
    articleId: string;
  
    @IsNotEmpty()
    @IsNumber()
    versionNumber: number;
  
    @IsNotEmpty()
    @IsString()
    content: string;
  
    @IsNotEmpty()
    @IsDate()
    savedAt: Date;
  
    @IsNotEmpty()
    @IsMongoId()
    savedBy: string; // This is User's ObjectId
  }

export class ReviewArticleDto {
  @IsNotEmpty()
  @IsIn(['published', 'rejected'])
  status: 'published' | 'rejected';

  @IsNotEmpty()
  @IsString()
  editorComment: string;
}