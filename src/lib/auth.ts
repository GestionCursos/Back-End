import "./load-env";
import { betterAuth } from "better-auth";
import { Pool } from "pg";

const pool = new Pool({
    host: process.env.DB_HOST,
    port: parseInt(process.env.DB_PORT || "5432", 10),
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
});

export const auth = betterAuth({
    database: pool,
    secret: process.env.BETTER_AUTH_SECRET,
    baseURL: process.env.BETTER_AUTH_URL,
    trustedOrigins: [
        process.env.FRONTEND_URL || "http://localhost:3000",
    ],
    advanced: {
        database: {
            generateId: "uuid",
        },
    },
    emailAndPassword: {
        enabled: true,
        disableSignUp: false,
        autoSignIn: false,
        async sendResetPassword({ user, url }) {
            const mailApiUrl = process.env.API_URL_CORREO;
            if (!mailApiUrl) {
                throw new Error("API_URL_CORREO no está configurada para enviar correos de recuperación.");
            }
            const res = await fetch(mailApiUrl, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    to: user.email,
                    subject: "Restablecer contraseña - EduEvents",
                    text: `Hola,\n\nRecibimos una solicitud para restablecer tu contraseña en EduEvents.\nHaz clic en el siguiente enlace para continuar:\n\n${url}\n\nSi no realizaste esta solicitud, puedes ignorar este correo.`,
                }),
            });
            if (!res.ok) {
                throw new Error(`No se pudo enviar el correo de recuperación (${res.status})`);
            }
        },
    },
});
