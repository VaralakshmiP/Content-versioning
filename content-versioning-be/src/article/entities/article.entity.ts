import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, HydratedDocument, Types } from 'mongoose';

@Schema({collection: 'articles'})
export class Article extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true })
  content: string;

  @Prop({ required: true })
  author: Types.ObjectId;

  @Prop({ required: true, enum: ['draft', 'submitted', 'under_review', 'published', 'rejected'] })
  status: string;

  @Prop()
  editorComment: string;
}

export const ArticleSchema = SchemaFactory.createForClass(Article);
export type ArticleDocument = HydratedDocument<Article>;

@Schema({collection: 'versions'})
export class Version {
    @Prop({ type: Types.ObjectId, required: true })
    articleId: Types.ObjectId;
  
    @Prop({ required: true })
    versionNumber: number;
  
    @Prop({ required: true })
    content: string;
  
    @Prop({ required: true })
    savedAt: Date;
  
    @Prop({ type: Types.ObjectId, required: true })
    savedBy: Types.ObjectId; // USer id
  }


export const VersionSchema = SchemaFactory.createForClass(Version);
export type VersionDocument = HydratedDocument<Version>;
