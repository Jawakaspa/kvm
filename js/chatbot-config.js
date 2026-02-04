/**
 * Configuration du Chatbot Kitview V2
 * ====================================
 * Support Claude ET ChatGPT avec switch automatique
 * 
 * MODES DE FONCTIONNEMENT :
 * 
 * 1. UNE SEULE CLÉ (Claude OU ChatGPT) :
 *    - Pas de switch affiché
 *    - Utilise automatiquement le LLM disponible
 * 
 * 2. DEUX CLÉS (Claude ET ChatGPT) :
 *    - Switch visible dans l'interface
 *    - L'utilisateur peut choisir
 *    - Défaut: selon defaultProvider
 * 
 * 3. AUCUNE CLÉ :
 *    - L'utilisateur entre sa propre clé via ⚙️
 */

const CHATBOT_CONFIG = {
    
    // ============================================
    // CLÉS API
    // ============================================
    
    // Claude (Anthropic)
    // Laisser vide pour désactiver Claude
    claudeKey: '',
    claudeModel: 'claude-haiku-4-5-20251001',
    
    // ChatGPT (OpenAI)
    // Laisser vide pour désactiver ChatGPT
    openaiKey: '',  // Mettre votre clé ici: 'sk-xxx'
    openaiModel: 'gpt-4o-mini',  // Économique. Alternative: 'gpt-4o'
    
    // ============================================
    // PROVIDER PAR DÉFAUT
    // ============================================
    // 'claude' ou 'openai' - utilisé si les deux clés sont présentes
    defaultProvider: 'claude',
    
    // ============================================
    // PARAMÈTRES DE GÉNÉRATION
    // ============================================
    maxTokens: 1024,
    temperature: 0.3,  // 0 = déterministe, 1 = créatif
    
    // ============================================
    // PERSONNALISATION
    // ============================================
    assistantName: 'Assistant Kitview',
    assistantSubtitle: 'Posez vos questions sur le manuel',
    
    // Sélecteur CSS pour extraire le contenu de la page
    contentSelector: '.help-section',
    
    // ============================================
    // SUGGESTIONS DE QUESTIONS
    // ============================================
    suggestions: {
        fr: [
            "Comment ajouter un nouveau dossier médical ?",
            "Montrer l'évolution d'un cas avant/après",
            "Où mettre mes clichés panoramiques ?",
            "Créer une lettre automatique au confrère",
            "Organiser mon espace de travail à ma façon",
            "Faire défiler mes clichés automatiquement",
            "Trier les cas par pathologie ou âge",
            "Retrouver des clichés d'il y a 6 mois",
            "Ajouter des annotations sur une radio",
            "Générer un dossier pour un congrès"
        ],
        en: [
            "How to add a new medical record?",
            "Show before/after case evolution",
            "Where to store my panoramic X-rays?",
            "Create an automatic referral letter",
            "Organize my workspace my way",
            "Auto-scroll through my images",
            "Sort cases by condition or age",
            "Find images from 6 months ago",
            "Add annotations to an X-ray",
            "Generate a folder for a conference"
        ]
    },
    
    // ============================================
    // COMPATIBILITÉ ANCIENNE VERSION
    // ============================================
    // Ces propriétés sont gardées pour compatibilité
    get apiKey() { return this.claudeKey; },
    get model() { return this.claudeModel; }
};

// Export pour le module
if (typeof window !== 'undefined') {
    window.CHATBOT_CONFIG = CHATBOT_CONFIG;
    console.log('[Chatbot Config] V2 chargée');
    
    // Log des providers disponibles
    const hasClaudeKey = CHATBOT_CONFIG.claudeKey && CHATBOT_CONFIG.claudeKey.trim();
    const hasOpenAIKey = CHATBOT_CONFIG.openaiKey && CHATBOT_CONFIG.openaiKey.trim();
    if (hasClaudeKey && hasOpenAIKey) {
        console.log('[Chatbot Config] Providers: Claude ✓ | ChatGPT ✓ (switch disponible)');
    } else if (hasClaudeKey) {
        console.log('[Chatbot Config] Provider: Claude uniquement');
    } else if (hasOpenAIKey) {
        console.log('[Chatbot Config] Provider: ChatGPT uniquement');
    } else {
        console.log('[Chatbot Config] Aucune clé configurée - clé utilisateur requise');
    }
}
