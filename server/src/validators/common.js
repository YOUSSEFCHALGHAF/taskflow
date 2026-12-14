// validators/common.js — morceaux réutilisés par tous les schémas
import { z } from 'zod';

// Tous les messages d'erreur de Zod en français
z.config(z.locales.fr());

export const objectId = z.string().regex(/^[a-f\d]{24}$/i, 'Identifiant invalide');
export const recherche = z.string().trim().max(50).optional();