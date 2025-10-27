import {
    addNotification,
    createFcmToken,
    getFcmTokenByUser,
    updateFcmToken,
} from "@repositories/notificationRepository";
import { createSNSEndpoint, sendPushNotification_SNS } from "./snsServices";

export const addFcmTokenService = async (token: string, id: number) => {
    try {
        const fcmToken = await getFcmTokenByUser(id);
        const endPointArn: string = await createSNSEndpoint(token);
        if (fcmToken) {
            await updateFcmToken(fcmToken, token, endPointArn);
        }

        await createFcmToken(id, token, endPointArn);
    } catch (error: unknown) {
        console.log("Error in addFcmTokenService");
        throw error;
    }
};

export const sendUserNotification = async (
    id: number,
    title: string,
    body: string,
    data?: Record<string, string>,
) => {
    try {
        // Get user's FCM tokens
        const tokenEntity = await getFcmTokenByUser(id);
        if (!tokenEntity || !tokenEntity.token) {
            console.log("No FCM token found for user:", id);
            return;
        }

        // Save notification to DB
        await addNotification(id, title, body);

        // Send push notification to that token
        //await sendPushNotification(tokenEntity.token, title, body, data);
        await sendPushNotification_SNS(tokenEntity.snsEndPointArn, title, body, data);
        console.log("Push notification sent to user:", id);
    } catch (error) {
        console.error("Error sending user notification:", error);
    }
};
