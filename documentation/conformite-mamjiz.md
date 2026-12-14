# Mamjiz — préparation de conformité, 14 décembre 2026
Version de travail : ne pas fusionner avant validation. Aucun nom civil, domicile ou SIRET ajouté.
## Avant lancement
- Confirmer la qualification de l'activité (affiliation et promotion Bercéa), et les obligations déclaratives / déontologiques. L'absence de revenus ne suffit pas à rendre l'édition non professionnelle. Si maintien d'un blog strictement personnel, envisager de désactiver la monétisation jusqu'à clarification, sans le faire sans accord.
- Vérifier les coordonnées réellement communiquées à Cloudflare et l'entité d'hébergement. Compléter l'identité du responsable RGPD ; ne pas assimiler le pseudonyme à une identité légale. Si édition professionnelle, compléter les mentions exigées.
- Vérifier les droits sur images et textes, mentionner l'affiliation à proximité de chaque lien et le lien d'intérêt avec Bercéa.
- MailerLite : deux formulaires intégrés (mantras et recettes), double opt-in désactivé ; les deux sont utilisés dans des automatisations. API ne permet pas de vérifier le texte/les cases ni de modifier leur contenu. Ne pas modifier sans validation la double confirmation. Vérifier également les pages externes d'inscription et toutes les automatisations. 
- Texte proposé avant inscription : « Ton adresse e-mail est nécessaire pour t'envoyer la ressource demandée. Pour connaître tes droits, consulte notre politique de confidentialité. » Si newsletter proposée : case non cochée « Je souhaite aussi recevoir les actualités et conseils Mamjiz par e-mail. Je peux me désinscrire à tout moment. » Le cadeau reste accessible sans consentement promotionnel. Séparer les groupes si nécessaire ; conserver la preuve de consentement. 
- Appliquer les durées proposées ou les adapter ; vérifier la suppression effective et les contrats de traitement (MailerLite, Cloudflare, OVH).
- Audit navigateur en session neuve : accueil, article et cadeaux ; examiner réseau, cookies, localStorage avant interaction, après refus et après acceptation. Vérifier paramètres Cloudflare et pixels MailerLite (ouvertures/clics). Ne pas affirmer absence de cookies sans test. Si nécessaire, installer une gestion de consentement gratuite avec blocage préalable, refus et retrait. Google Fonts : envisager hébergement local des polices sous licence applicable.
- Confirmer si des CGV ou informations contractuelles supplémentaires sont nécessaires en cas de vente future ou service numérique fourni contre données personnelles.
- Retirer les blocs version de travail et noindex uniquement quand les pages sont prêtes ; fusionner puis vérifier déploiement Cloudflare et formulaires sur mobile.
## Références
- LCEN art. 1-1 : https://www.legifrance.gouv.fr/affichTexteArticle.do?cidTexte=JORFTEXT000000801164&idArticle=LEGIARTI000049568614
- Économie : https://www.economie.gouv.fr/suis-je-influenceur-demarches
- CNIL : https://www.cnil.fr/fr/informer-les-personnes ; https://www.cnil.fr/fr/exemples-de-formulaire-de-collecte-de-donnees-caractere-personnel ; https://www.cnil.fr/fr/cookies-et-autres-traceurs/regles/cookies/FAQ
- Cloudflare : https://www.cloudflare.com/policies/terms/ 
- MailerLite : https://www.mailerlite.com/legal/data-processing-agreement ; https://www.mailerlite.com/help/which-cookies-are-used-by-mailerlite-forms
- Amazon : https://partenaires.amazon.fr/help/node/topic/GHQNZAU6669EZS98
