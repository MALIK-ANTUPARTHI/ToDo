import { SNSClient, CreatePlatformEndpointCommand, PublishCommand } from "@aws-sdk/client-sns";
import type { GcmPayload } from "@utilities/interfaces";
import dotenv from "dotenv";
dotenv.config();

const sns = new SNSClient({
    region: process.env.AWS_REGION!,
    credentials: {
        accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
        secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
    },
});

// Create an endpoint for the user's FCM token
export async function createSNSEndpoint(fcmToken: string): Promise<string> {
    try {
        const command = new CreatePlatformEndpointCommand({
            PlatformApplicationArn: process.env.AWS_PLATFORM_ARN,
            Token: fcmToken,
        });

        const response = await sns.send(command);
        console.log("SNS Endpoint created:", response.EndpointArn);
        return response.EndpointArn!;
    } catch (error: unknown) {
        console.log("Error encountered in createSNSEndpoint Sns service");
        throw error;
    }
}

// Send a notification via SNS to a specific endpoint
export async function sendPushNotification_SNS(
    endpointArn: string,
    title: string,
    body: string,
    data?: Record<string, string>, // optional custom data
): Promise<void> {
    try {
        const payload: GcmPayload = { notification: { title, body } };
        if (data) {
            payload.data = data;
        }

        const message = {
            GCM: JSON.stringify(payload), // SNS expects a stringified JSON here
        };

        const command = new PublishCommand({
            MessageStructure: "json",
            Message: JSON.stringify(message),
            TargetArn: endpointArn,
        });

        const response = await sns.send(command);
        console.log("Notification sent:", response.MessageId);
    } catch (error: unknown) {
        console.log("Error encountered in sendPushNotification_SNS Sns service");
        throw error;
    }
}
