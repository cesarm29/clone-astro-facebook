import { Reaction, ReactionType } from '../entities/Reaction';

export interface IReactionRepository {
  toggle(userId: string, postId: string, type: ReactionType): Promise<Reaction | null>;
  findByPostId(postId: string): Promise<Reaction[]>;
  findByUserAndPost(userId: string, postId: string): Promise<Reaction | null>;
}
