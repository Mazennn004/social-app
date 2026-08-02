import { firebaseAuthConfig } from "../../config";
import { getMessaging } from "firebase-admin/messaging";

export class NotificationService {
    constructor() {}

    async sendNotificationToDevice(deviceToken: string, message: string, title: string = "New Notification") {
        try {
            const response = await getMessaging(firebaseAuthConfig).send({
                token: deviceToken,
                notification: {
                    title: title,
                    body: message
                }
            });
            console.log("Successfully sent message:", response);
            return response;
        } catch (error) {
            console.error("Error sending message:", error);
            throw error;
        }
    }
}