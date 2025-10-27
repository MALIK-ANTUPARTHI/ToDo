import admin from "firebase-admin";
import dotenv from "dotenv";
import type { Messaging } from "firebase-admin/messaging";

dotenv.config();

const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT!);

admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
});

export const fcm: Messaging = admin.messaging();
