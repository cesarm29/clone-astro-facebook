import { IReactionRepository } from '../../domain/repositories/IReactionRepository';
import { Reaction, ReactionType } from '../../domain/entities/Reaction';

export class ReactionService {
  constructor(private reactionRepo: IReactionRepository) {}

  async toggle(userId: string, postId: string, type: ReactionType): Promise<Reaction | null> {
    return this.reactionRepo.toggle(userId, postId, type);
  }

  async getByPostId(postId: string): Promise<Reaction[]> {
    return this.reactionRepo.findByPostId(postId);
  }
}
