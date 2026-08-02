import { initializeApp, cert, ServiceAccount } from "firebase-admin/app";
import serviceAccount from "../../serviceAccount.json";

const app = initializeApp({
    credential: cert(serviceAccount as ServiceAccount)
});

export default app;