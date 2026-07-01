import { INotificationRepository } from '../../domain/repositories/INotificationRepository';
import { Notification } from '../../domain/entities/Notification';

export class NotificationService {
  constructor(private notifRepo: INotificationRepository) {}

  async getByUserId(userId: string): Promise<Notification[]> {
    return this.notifRepo.findByUserId(userId);
  }

  async markAsRead(id: string): Promise<Notification> {
    return this.notifRepo.markAsRead(id);
  }

  async create(userId: string, message: string): Promise<Notification> {
    return this.notifRepo.create({ userId, message, read: false });
  }
}
