import type { FcmMessage } from "@utilities/interfaces";
import { fcm } from "firebase";

// Send notification to a single device
export async function sendPushNotification(
    deviceToken: string,
    title: string,
    body: string,
    data?: Record<string, string>, // optional custom data
) {
    const message: FcmMessage = {
        notification: { title, body },
        token: deviceToken,
    };

    if (data) {
        message.data = data;
    }

    try {
        const response = await fcm.send(message);
        console.log("Notification sent successfully:", response);
        return response;
    } catch (error) {
        console.error("Error sending notification:", error);
        throw error;
    }
}
