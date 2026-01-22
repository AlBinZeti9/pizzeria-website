# Intégration n8n - Automations ANIMA PIZZERIA

Ce document explique comment configurer les automations n8n pour le site web ANIMA PIZZERIA.

## 🎯 Objectif

Automatiser:
- Réception des demandes de contact
- Notifications par email
- Capture des leads
- Follow-up automatique

## 📋 Prérequis

- Un compte n8n.io (cloud) ou installation self-hosted
- Accès à la boîte email `animadelapizza@gmail.com`
- (Optionnel) Base de données pour stocker les leads

## 🚀 Configuration n8n

### 1. Créer un Workflow de Contact

#### Étape 1: Webhook Node

1. Créer un nouveau workflow dans n8n
2. Ajouter un node "Webhook"
3. Configuration:
   - **Method**: POST
   - **Path**: /contact-pizzeria
   - **Response Mode**: Respond Immediately
   - **Response Code**: 200

4. Copier l'URL du webhook (ex: `https://your-n8n.app/webhook/contact-pizzeria`)

#### Étape 2: Email Notification Node

1. Ajouter un node "Send Email" (Gmail ou SMTP)
2. Connecter au Webhook node
3. Configuration Gmail:
   - **From**: `animadelapizza@gmail.com`
   - **To**: `animadelapizza@gmail.com`
   - **Subject**: `🍕 Nouveau message depuis le site web`
   - **Text**: 
     ```
     Nouveau message reçu:
     
     Nom: {{$json["name"]}}
     Email: {{$json["email"]}}
     Téléphone: {{$json["phone"]}}
     Sujet: {{$json["subject"]}}
     
     Message:
     {{$json["message"]}}
     
     Reçu le: {{$now}}
     ```

#### Étape 3: (Optionnel) Stocker dans une Base

1. Ajouter un node "PostgreSQL" / "MySQL" / "Airtable"
2. Configuration:
   - **Operation**: Insert
   - **Table**: leads
   - **Columns**: name, email, phone, subject, message, created_at

#### Étape 4: (Optionnel) Envoyer une Confirmation

1. Ajouter un node "Send Email"
2. Configuration:
   - **From**: `animadelapizza@gmail.com`
   - **To**: `{{$json["email"]}}`
   - **Subject**: `Message reçu - ANIMA PIZZERIA`
   - **HTML**:
     ```html
     <h2>Bonjour {{$json["name"]}},</h2>
     
     <p>Nous avons bien reçu votre message et nous vous répondrons dans les plus brefs délais.</p>
     
     <p><strong>Récapitulatif de votre demande:</strong></p>
     <p>{{$json["message"]}}</p>
     
     <p>À très bientôt,<br>
     L'équipe ANIMA PIZZERIA</p>
     
     <hr>
     <p><small>Plage de Yoff - BCEAO, Dakar<br>
     Tél: 78 173 57 22<br>
     Email: animadelapizza@gmail.com</small></p>
     ```

#### Étape 5: Activer le Workflow

1. Cliquer sur "Save"
2. Activer le workflow (toggle en haut à droite)
3. Tester avec l'onglet "Test workflow"

### 2. Workflow de Réservation

Créer un workflow similaire mais spécifique aux réservations:

```
Webhook → Parse Data → Send to WhatsApp Business API → Store in DB → Send Confirmation
```

#### Configuration Spécifique:

- **Webhook Path**: `/reservation-pizzeria`
- **Email Subject**: `📅 Nouvelle réservation`
- **Données attendues**: name, email, phone, date, time, guests, message

### 3. Workflow de Commande Traiteur

```
Webhook → Send Email → Create Quote → Follow-up After 24h
```

#### Configuration:

- **Webhook Path**: `/catering-pizzeria`
- **Email Subject**: `🎉 Demande de service traiteur`

### 4. Follow-up Automatique

#### Workflow avec Délai:

1. **Webhook** reçoit la demande
2. **Wait Node** attend 24 heures
3. **IF Node** vérifie si la demande a été traitée
4. **Send Email** envoie un follow-up si non traité

#### Configuration Wait Node:
- **Wait Amount**: 24
- **Wait Unit**: Hours

#### Configuration Follow-up Email:
```
Sujet: Suivi de votre demande - ANIMA PIZZERIA

Bonjour {{$json["name"]}},

Nous avons bien reçu votre demande il y a 24h. 
Nous voulions nous assurer que vous avez reçu notre réponse.

Si ce n'est pas le cas, n'hésitez pas à nous contacter directement:
- Téléphone: 78 173 57 22
- WhatsApp: wa.me/221781735722
- Email: animadelapizza@gmail.com

À très bientôt,
L'équipe ANIMA PIZZERIA
```

## 🔗 Intégration avec le Site Web

### Option 1: Redirection WhatsApp (Implémentation Actuelle)

Le site redirige vers WhatsApp pour un contact direct.

**Avantages**:
- Simple et direct
- Pas de serveur nécessaire
- Conversation immédiate

### Option 2: Webhook n8n

Pour implémenter l'envoi direct vers n8n:

1. Créer un fichier `/lib/n8n.ts`:

```typescript
export async function sendToN8n(webhookUrl: string, data: any) {
  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error('Failed to send to n8n');
    }

    return await response.json();
  } catch (error) {
    console.error('Error sending to n8n:', error);
    throw error;
  }
}
```

2. Mettre à jour le formulaire de contact:

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    // Envoyer à n8n
    await sendToN8n(
      process.env.NEXT_PUBLIC_N8N_WEBHOOK_CONTACT || '',
      formData
    );

    // Aussi ouvrir WhatsApp pour contact direct
    window.open(createWhatsAppLink(whatsappMessage), '_blank');

    setSubmitStatus('success');
  } catch (error) {
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false);
  }
};
```

3. Ajouter les variables d'environnement:

```env
NEXT_PUBLIC_N8N_WEBHOOK_CONTACT=https://your-n8n.app/webhook/contact-pizzeria
NEXT_PUBLIC_N8N_WEBHOOK_RESERVATION=https://your-n8n.app/webhook/reservation-pizzeria
NEXT_PUBLIC_N8N_WEBHOOK_CATERING=https://your-n8n.app/webhook/catering-pizzeria
```

## 📊 Analytics et Reporting

### Workflow de Reporting Hebdomadaire

```
Schedule Trigger (Every Monday) → Query Database → Format Report → Send Email
```

#### Configuration:

```
Sujet: 📊 Rapport Hebdomadaire - ANIMA PIZZERIA

Résumé de la semaine dernière:

📩 Total de messages: {{$json["total_messages"]}}
📅 Réservations: {{$json["total_reservations"]}}
🎉 Demandes traiteur: {{$json["total_catering"]}}

Top 3 demandes:
1. {{$json["top_requests"][0]}}
2. {{$json["top_requests"][1]}}
3. {{$json["top_requests"][2]}}

Taux de réponse: {{$json["response_rate"]}}%
```

## 🔐 Sécurité

### Protéger les Webhooks

1. Ajouter un token de sécurité dans les headers:

```typescript
headers: {
  'Content-Type': 'application/json',
  'X-Auth-Token': process.env.N8N_AUTH_TOKEN,
}
```

2. Dans n8n, ajouter un IF node pour vérifier le token:

```
IF {{$node["Webhook"].json["headers"]["x-auth-token"]}} = YOUR_SECRET_TOKEN
```

### Rate Limiting

Ajouter un node "Rate Limit" pour prévenir les abus:
- Maximum 10 requêtes par IP par heure
- Bloquer après 3 tentatives échouées

## 🧪 Tests

### Tester les Webhooks

1. Utiliser Postman ou curl:

```bash
curl -X POST https://your-n8n.app/webhook/contact-pizzeria \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "phone": "77 123 45 67",
    "subject": "reservation",
    "message": "Test message"
  }'
```

2. Vérifier:
   - ✅ Email reçu
   - ✅ Données stockées (si DB configurée)
   - ✅ Email de confirmation envoyé

## 📱 Intégration WhatsApp Business API (Avancé)

Pour une intégration complète avec WhatsApp Business API:

1. Créer un compte WhatsApp Business API
2. Obtenir les credentials
3. Dans n8n, ajouter un node "WhatsApp Business"
4. Configuration:
   - **To**: {{$json["phone"]}}
   - **Message**: Template de confirmation

## 📈 Évolutions Futures

1. **Chatbot**: Intégrer un chatbot pour réponses automatiques
2. **CRM**: Connecter à un CRM (HubSpot, Pipedrive)
3. **SMS**: Envoyer des SMS de confirmation
4. **Calendrier**: Synchroniser avec Google Calendar pour les réservations
5. **Paiement**: Intégrer un système de paiement en ligne

## 🆘 Support

- Documentation n8n: https://docs.n8n.io
- Community: https://community.n8n.io
- YouTube: Tutoriels n8n workflow

## 💡 Exemples de Workflows

Tous les workflows exemples sont disponibles sur demande au format JSON.
