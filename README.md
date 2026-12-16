# Cartage INNOVA — Streaming
Application Next.js autonome pour le cinéma à la demande; le prototype Studios est maintenu séparément à https://carthage-nova-ai.vercel.app/.

## Installation
- Node.js 22+, npm install, npm run dev.
- Configurer DATABASE_URL dans .env.local (connexion Neon poolée); ne jamais committer le secret.
- Appliquer la migration `db/001_streaming.sql` sur le projet Neon Cartage INNOVA après validation sur une branche.
- npm test, npm run build. Le projet utilise Next.js 16.5.2.

## Fonctionnalités
Catalogue dynamique, recherche par titre/genre, fiche film, lecture MP4 et HLS, historique local et liste personnelle dans le navigateur. Les films de démonstration proviennent de projets Blender Open Movies sous licences Creative Commons, avec attribution visible et liens vers les sources. Les couvertures optimisées proviennent des visuels de présentation officiels de Blender Studio (studio.blender.org/projects/sintel/, /tears-of-steel/, /big-buck-bunny/, /elephants-dream/), © Blender Foundation. Les films de démonstration sont diffusés via leurs sources officielles (lecteurs YouTube intégrés et fichier WebM Xiph). Appliquer aussi db/002_demo_sources.sql pour les URL vérifiées. L'historique local de position est pris en charge pour les vidéos natives et HLS uniquement.

La lecture HLS accepte un identifiant Mux public ou une URL HLS légitime. Aucun compte Mux n'est activé. La plateforme n'héberge ni ne transcode encore les films; elle n'implémente pas les comptes abonnés, la facturation, le contrôle d'accès payant, les téléchargements privés ou la DRM. Ne pas publier un film sans droits de diffusion. Pour un catalogue commercial, prévoir des identifiants Mux signés et autorisés côté serveur.

Endpoint de supervision: /api/health. En cas d'indisponibilité Neon, le catalogue de démonstration est affiché avec une indication de secours. Les données du studio existantes ne sont pas modifiées.

## Licences
Code applicatif original. HLS.js est utilisé conformément à sa licence Apache-2.0; Next.js, React et le driver Neon conservent leurs licences respectives. Aucun code ni contenu propriétaire de Netflix n'est importé.
