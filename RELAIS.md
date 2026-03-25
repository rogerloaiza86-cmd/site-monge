# Document Relais - Intégration du contenu du site LPO Monge

> Ce document liste les modifications à apporter pour intégrer le contenu authentique du site d'origine :
> **https://lyc-monge-savigny.ac-versailles.fr/**

---

## 1. PAGE D'ACCUEIL (`src/app/page.tsx`)

### 1.1 Section Hero
**MODIFICATION :** Mettre à jour le texte de bienvenue

**AVANT :**
```
Bienvenue au Lycée Polyvalent Gaspard Monge, labellisé Lycée des Métiers de l'Automobile et de la Logistique. De la voie générale à l'alternance, découvrez une palette de formations unique.
```

**APRÈS :**
```
Lycée des métiers de l'automobile et de la logistique — Former les experts de la mobilité de demain.
```

### 1.2 Section Actualités - Remplacer les 3 actualités actuelles

**ACTUALITÉ 1 : Pré-inscription Bac Pro MV Alternance**
- **Titre :** Pré-inscription en Bac Pro Maintenance des Véhicules en Alternance
- **Catégorie :** Alternance
- **Date :** À la une
- **Description :** Lien pour une pré-inscription en Bac Pro MV en alternance 2026
- **Image :** https://kimi-web-img.moonshot.cn/prod-data/online-image/search-upload/fc0679690821955d63c299b41047dabd.png

**ACTUALITÉ 2 : Pré-inscription BTS MV Alternance**
- **Titre :** Pré-inscription en BTS Maintenance des Véhicules en Alternance
- **Catégorie :** Alternance
- **Date :** À la une
- **Description :** Tu es passionné(e) par l'automobile, la mécanique, la technologie ? Le BTS Maintenance des Véhicules te forme à un métier concret, recherché et en constante évolution.
- **Image :** https://kimi-web-img.moonshot.cn/prod-data/online-image/search-upload/80719f059dcbf028b804f533a2de9463.png

**ACTUALITÉ 3 : Taxe d'apprentissage 2026**
- **Titre :** Taxe d'apprentissage 2026
- **Catégorie :** Entreprises
- **Date :** À la une
- **Description :** Informations à destination des entreprises pour participer à la taxe d'apprentissage 2026. SIRET: 199 106 337 000 17 - UAI: 0912142
- **Image :** https://kimi-web-img.moonshot.cn/prod-data/online-image/search-upload/7c60d05884dd700cf82eefe294f786fe.png

### 1.3 Section "Simulateurs BAC" (Nouvelle section à ajouter)

Ajouter une nouvelle section entre les actualités et le CTA avec les simulateurs :

```
## Simulateurs BAC

### Simulateur bac STI2D
Vous pouvez maintenant simuler votre résultat au bac en vous munissant de vos bulletins de terminale et de première.

### Simulateur BAC Général
Vous pouvez maintenant simuler votre résultat au bac en vous munissant de vos bulletins de terminale et de première.
```

---

## 2. FOOTER (`src/components/Footer.tsx`)

### 2.1 Informations de contact
**MODIFICATION :** Remplacer l'adresse fictive par l'adresse réelle

**AVANT :**
```
123 Avenue de l'Excellence
75000 Ville — France
contact@lpo-monge.fr
```

**APRÈS :**
```
16 rue du Lycée
91600 Savigny-sur-Orge

Tél : 01 69 96 33 00
ce.0912142a@ac-versailles.fr
```

### 2.2 Numéro UAI à ajouter dans le copyright
**MODIFICATION :** Ajouter le numéro UAI dans le footer

**APRÈS :**
```
© 2024 Lycée Polyvalent Gaspard Monge - UAI: 0912142A - Tous droits réservés.
```

---

## 3. TOP NAVBAR (`src/components/TopNavBar.tsx`)

### 3.1 Ajouter le lien ENT
**MODIFICATION :** Remplacer le lien "Cantine" par "ENT"

**LIEN ENT :** https://ent.iledefrance.fr/

---

## 4. PAGE PARTENAIRES (`src/app/(inner)/partenaires/page.tsx`)

### 4.1 Ajouter une section Taxe d'apprentissage
Ajouter une section dédiée avec :
- SIRET : 199 106 337 000 17
- UAI : 0912142
- Lien vers les informations pour les entreprises

---

## 5. ASSETS À RÉCUPÉRER

Les images suivantes sont disponibles sur le site d'origine et peuvent être utilisées :

1. **Logo officiel** - À récupérer depuis le site source
2. **Photos des formations** - Disponibles dans les actualités
3. **Images des partenaires** - BMW, etc.

---

## 6. CHECKLIST DES MODIFICATIONS

- [ ] Hero texte mis à jour
- [ ] Actualité 1 : Bac Pro MV Alternance
- [ ] Actualité 2 : BTS MV Alternance
- [ ] Actualité 3 : Taxe d'apprentissage
- [ ] Section Simulateurs BAC ajoutée
- [ ] Footer adresse corrigée
- [ ] Footer téléphone ajouté
- [ ] Footer email corrigé
- [ ] Footer UAI ajouté
- [ ] Lien ENT dans la navbar
- [ ] Page Partenaires avec Taxe d'apprentissage

---

*Document créé le : 25/03/2026*
*Source : https://lyc-monge-savigny.ac-versailles.fr/*
