import { AppDataSource } from "db";
import { NotificationEntity } from "@entities/Notification";
import { FcmTokenEntity } from "@entities/Token";

export const addNotification = async (
    userId: number,
    title: string,
    body: string,
): Promise<NotificationEntity> => {
    try {
        const notificationRepository = AppDataSource.getRepository(NotificationEntity);
        const notification = notificationRepository.create({ user: { id: userId }, title, body });
        return await notificationRepository.save(notification);
    } catch (error) {
        console.log("Error in addNotification db operation");
        throw error;
    }
};

export const getNotificationsByUser = async (userId: number): Promise<NotificationEntity[]> => {
    try {
        const notificationRepository = AppDataSource.getRepository(NotificationEntity);
        return await notificationRepository.find({
            where: { user: { id: userId } },
            order: { createdAt: "DESC" },
        });
    } catch (error) {
        console.log("Error in getNotificationsByUser db operation");
        throw error;
    }
};

export const markNotificationAsRead = async (notificationId: number): Promise<void> => {
    try {
        const notificationRepository = AppDataSource.getRepository(NotificationEntity);
        await notificationRepository.update({ id: notificationId }, { read: true });
    } catch (error) {
        console.log("Error in markNotificationAsRead db operation");
        throw error;
    }
};

export const deleteNotification = async (notificationId: number): Promise<void> => {
    try {
        const notificationRepository = AppDataSource.getRepository(NotificationEntity);
        await notificationRepository.delete({ id: notificationId });
    } catch (error) {
        console.log("Error in deleteNotification db operation");
        throw error;
    }
};

export const createFcmToken = async (id: number, token: string, snsEndPointArn: string) => {
    try {
        const tokenRepository = AppDataSource.getRepository(FcmTokenEntity);
        const newToken = tokenRepository.create({ user: { id: id }, token, snsEndPointArn });
        await tokenRepository.save(newToken);
    } catch (error: unknown) {
        console.log("Error in createFcmToken db operation");
        throw error;
    }
};

export const updateFcmToken = async (
    fcmToken: FcmTokenEntity,
    token: string,
    snsEndPointArn: string,
) => {
    try {
        const tokenRepository = AppDataSource.getRepository(FcmTokenEntity);
        fcmToken.token = token;
        fcmToken.snsEndPointArn = snsEndPointArn;
        await tokenRepository.save(fcmToken);
    } catch (error: unknown) {
        console.log("Error in updateFcmToken db operation");
        throw error;
    }
};

export const findFcmToken = async (token: string) => {
    try {
        const tokenRepository = AppDataSource.getRepository(FcmTokenEntity);
        const isExists = await tokenRepository.exists({ where: { token } });
        return isExists;
    } catch (error: unknown) {
        console.log("Error in findFcmToken db operation");
        throw error;
    }
};

export const getFcmTokenByUser = async (userId: number): Promise<FcmTokenEntity | null> => {
    try {
        const tokenRepository = AppDataSource.getRepository(FcmTokenEntity);
        return await tokenRepository.findOne({
            where: { user: { id: userId } },
        });
    } catch (error) {
        console.log("Error in getFcmTokensByUser db operation");
        throw error;
    }
};

export const deleteFcmToken = async (token: string): Promise<void> => {
    try {
        const tokenRepository = AppDataSource.getRepository(FcmTokenEntity);
        await tokenRepository.delete({ token });
    } catch (error) {
        console.log("Error in deleteFcmToken db operation");
        throw error;
    }
};
