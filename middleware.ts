

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import * as jose from 'jose'; 

// Le secret doit être le même que celui utilisé pour signer les JWT lors de la connexion.
const SECRET = process.env.JWT_SECRET || "secret_key_temporaire"; 
const secretKey = new TextEncoder().encode(SECRET);

interface JwtPayload {
    id: string;
    email: string;
    role: string; // Ex: admin, caissier, gerant, etc.
}

export async function middleware(req: NextRequest) {
    const token = req.cookies.get("token")?.value;
    const url = req.nextUrl.pathname;
    
    // Vrai si un token existe
    const isAuthenticated = !!token;
    
    // ------------------------------------
    // 1. GESTION DE L'AUTHENTIFICATION
    // ------------------------------------
    
    // Si l'utilisateur n'a pas de token, il est redirigé vers la page de connexion.
    if (!isAuthenticated) {
        return NextResponse.redirect(new URL("/auth", req.url));
    }

    try {
        // Vérification et décodage du token pour obtenir le rôle
        const { payload } = await jose.jwtVerify(token, secretKey);
        const decoded = payload as unknown as JwtPayload; 
        const userRole = decoded.role;
        
        // Définition claire des zones d'accès
        const isDashboardAdmin = url.startsWith("/Dashboard") && !url.startsWith("/DashboardUser");
        const isDashboardUser = url.startsWith("/DashboardUser");

        // ------------------------------------
        // 2. LOGIQUE D'AUTORISATION ET DE REDIRECTION (Blocage de fraude d'accès)
        // ------------------------------------
        
        // --- Cas de l'ADMIN (Rôle: "admin") ---
        if (userRole === "admin") {
            // Blocage de fraude : Si l'Admin essaie d'accéder à la zone utilisateur (/DashboardUser...)
            if (isDashboardUser) {
                 // Redirection vers sa zone autorisée (/Dashboard)
                 return NextResponse.redirect(new URL("/Dashboard", req.url));
            }
            
            // Si l'Admin est sur /Dashboard (ou une de ses sous-routes), on autorise.
            return NextResponse.next(); 
        }

        // --- Cas des Utilisateurs Simples (Rôle: Non-"admin") ---

        // Blocage de fraude : Si un utilisateur non-Admin essaie d'accéder à la zone Admin (/Dashboard...)
        if (isDashboardAdmin) {
            console.log(`Accès Admin refusé pour le rôle: ${userRole}. Redirection vers zone utilisateur.`);
            // Redirection vers sa zone autorisée (/DashboardUser)
            return NextResponse.redirect(new URL("/DashboardUser", req.url));
        }

        // Si l'utilisateur simple accède à SA zone (/DashboardUser...)
        if (isDashboardUser) {
             return NextResponse.next(); // Autoriser l'accès
        }

        // Si la route est couverte par le matcher mais n'est pas gérée, on autorise (fail safe).
        return NextResponse.next();

    } catch (err) {
        // 🚨 Gère les tokens invalides, expirés ou falsifiés (Protection contre les boucles)
        console.error("Token invalide ou erreur de décodage:", err); 
        
        // Supprime le cookie invalide et redirige vers la connexion
        const redirectResponse = NextResponse.redirect(new URL("/auth", req.url));
        redirectResponse.cookies.delete("token"); 
        
        return redirectResponse;
    }
}

// --- Configuration ---
export const config = {
    // Le middleware s'applique à toutes les routes nécessitant une vérification de rôle.
    matcher: [
        "/Dashboard/:path*",    
        "/DashboardUser/:path*", 
    ],
};