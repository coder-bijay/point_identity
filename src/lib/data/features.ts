import { type DictionaryType } from '@/get-dictionary';

export const browserDefenseFeature = (pricing: DictionaryType['pricing']) => {
  return {
    individualPlan: [
      {
        title: pricing.protection_against,
        items: [
          pricing.phishing_attacks,
          pricing.scams,
          pricing.social_engineering,
          pricing.identity_theft,
          pricing.credential_theft,
          pricing.malware,
          pricing.ransomware,
          pricing.malicious_url,
          pricing.xss_attacks,
          pricing.clickjacking_attack,
        ],
      },
      {
        title: `${pricing.across_attack_vectors}:`,
        items: [pricing.internet, pricing.email, pricing.sms, pricing.instant_messaging, pricing.cloud_applications],
      },
    ],
    organizationPlan: [
      {
        title: pricing.protection_against,
        items: [
          pricing.phishing_attacks,
          pricing.scams,
          pricing.social_engineering,
          pricing.identity_theft,
          pricing.credential_theft,
          pricing.malware,
          pricing.ransomware,
          pricing.malicious_url,
        ],
      },
      {
        title: `${pricing.across_attack_vectors}:`,
        items: [pricing.internet, pricing.email, pricing.sms, pricing.instant_messaging, pricing.cloud_applications],
      },
    ],
  };
};

export const activeDefenseFeature = (pricing: DictionaryType['pricing']) => {
  return {
    organizationPlan: [
      {
        title: pricing.protection_against,
        items: [pricing.ddos_layer_7, pricing.automated_threats, pricing.bot_attacks, pricing.web_scraping],
      },
      {
        title: `${pricing.cross_platform}:`,
        items: [pricing.web, pricing.android, pricing.ios],
      },
    ],
  };
};

export const activeDefenseApplicationFeature = (pricing: DictionaryType['pricing']): string[] => [
  pricing.intelligent_geo_blocking,
  pricing.threats_intelligence,
  pricing.threats_detection_and_mitigation,
  pricing.support,
];

export const activeDefenseBotsFeature = (pricing: DictionaryType['pricing']): string[] => [
  pricing.bots_passive_protection,
  pricing.intelligent_geo_blocking,
  pricing.threats_intelligence,
  pricing.intelligent_device_fingerprinting,
  pricing.support,
];

export const activeDefenseAccountFeature = (pricing: DictionaryType['pricing']): string[] => [
  pricing.all_bots_defense_features,
  pricing.account_creation_protection,
  pricing.login_passive_protection,
  pricing.content_security,
  pricing.email_risk_prevention,
  pricing.phone_number_risk_prevention,
];

export const activeDefensePaymentProtectionFeature = (pricing: DictionaryType['pricing']): string[] => [
  pricing.all_account_defense_features,
  pricing.credit_card_fraud_protection,
  pricing.account_takeover_protection,
  pricing.account_sharing_protection,
  pricing.chargeback_fraud_protection,
  pricing.aml_verification_pep_rca_sanctions_crime_list_watchlist,
];
