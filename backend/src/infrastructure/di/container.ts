import { Pool } from 'pg';
import { PgUserRepository } from '../persistence/PgUserRepository';
import { PgPostRepository } from '../persistence/PgPostRepository';
import { PgCommentRepository } from '../persistence/PgCommentRepository';
import { PgReactionRepository } from '../persistence/PgReactionRepository';
import { PgFriendRequestRepository } from '../persistence/PgFriendRequestRepository';
import { PgNotificationRepository } from '../persistence/PgNotificationRepository';
import { AuthService } from '../../application/services/AuthService';
import { UserService } from '../../application/services/UserService';
import { PostService } from '../../application/services/PostService';
import { CommentService } from '../../application/services/CommentService';
import { ReactionService } from '../../application/services/ReactionService';
import { FriendService } from '../../application/services/FriendService';
import { NotificationService } from '../../application/services/NotificationService';
import { AuthController } from '../../interfaces/controllers/AuthController';
import { UserController } from '../../interfaces/controllers/UserController';
import { PostController } from '../../interfaces/controllers/PostController';
import { CommentController } from '../../interfaces/controllers/CommentController';
import { ReactionController } from '../../interfaces/controllers/ReactionController';
import { FriendController } from '../../interfaces/controllers/FriendController';
import { NotificationController } from '../../interfaces/controllers/NotificationController';

export class Container {
  public pool: Pool;
  public userRepo: PgUserRepository;
  public postRepo: PgPostRepository;
  public commentRepo: PgCommentRepository;
  public reactionRepo: PgReactionRepository;
  public friendRepo: PgFriendRequestRepository;
  public notifRepo: PgNotificationRepository;
  public authService: AuthService;
  public userService: UserService;
  public postService: PostService;
  public commentService: CommentService;
  public reactionService: ReactionService;
  public friendService: FriendService;
  public notifService: NotificationService;
  public authController: AuthController;
  public userController: UserController;
  public postController: PostController;
  public commentController: CommentController;
  public reactionController: ReactionController;
  public friendController: FriendController;
  public notificationController: NotificationController;

  constructor() {
    this.pool = new Pool({
      host: process.env.DB_HOST || 'localhost',
      port: parseInt(process.env.DB_PORT || '5432'),
      user: process.env.DB_USER || 'postgres',
      password: process.env.DB_PASSWORD || 'postgres',
      database: process.env.DB_NAME || 'facebook_clone'
    });
    this.userRepo = new PgUserRepository(this.pool);
    this.postRepo = new PgPostRepository(this.pool);
    this.commentRepo = new PgCommentRepository(this.pool);
    this.reactionRepo = new PgReactionRepository(this.pool);
    this.friendRepo = new PgFriendRequestRepository(this.pool);
    this.notifRepo = new PgNotificationRepository(this.pool);
    this.authService = new AuthService(this.userRepo);
    this.userService = new UserService(this.userRepo);
    this.postService = new PostService(this.postRepo, this.friendRepo);
    this.commentService = new CommentService(this.commentRepo);
    this.reactionService = new ReactionService(this.reactionRepo);
    this.friendService = new FriendService(this.friendRepo, this.userRepo);
    this.notifService = new NotificationService(this.notifRepo);
    this.authController = new AuthController(this.authService);
    this.userController = new UserController(this.userService);
    this.postController = new PostController(this.postService);
    this.commentController = new CommentController(this.commentService);
    this.reactionController = new ReactionController(this.reactionService);
    this.friendController = new FriendController(this.friendService);
    this.notificationController = new NotificationController(this.notifService);
  }
}
