import syndicateConfig from "@/tenants/syndicate.json";

export interface TenantToken {
  address: string;
  symbol: string;
  decimals: number;
  name: string;
  chainId: number;
}

export interface TenantCustomization {
  primary: string;
  secondary: string;
  tertiary: string;
  neutral: string;
  wash: string;
  line: string;
  positive: string;
  negative: string;
  brandPrimary: string;
  brandSecondary: string;
}

export interface TenantLink {
  name: string;
  title: string;
  url: string;
}

export interface TenantPage {
  title: string;
  description: string;
}

export interface TenantAssets {
  logo: string;
  hero: string;
  success: string;
  pending: string;
  delegate: string;
  infoCards: string[];
}

export interface TenantConfig {
  id: string;
  name: string;
  title: string;
  organization: {
    title: string;
  };
  assets: TenantAssets;
  tokens: TenantToken[];
  customization: TenantCustomization;
  links: TenantLink[];
  pages: {
    home: TenantPage;
    delegates: TenantPage;
    proposals: TenantPage;
    forums: TenantPage;
    info: TenantPage;
  };
  toggles: {
    delegates: boolean;
    proposals: boolean;
    forums: boolean;
    info: boolean;
  };
}

// Map of available tenants
const tenants: Record<string, TenantConfig> = {
  syndicate: syndicateConfig as TenantConfig,
};

// Get current tenant from environment variable, default to syndicate
export function getTenant(): TenantConfig {
  const tenantId = process.env.NEXT_PUBLIC_TENANT || "syndicate";
  const tenant = tenants[tenantId];
  
  if (!tenant) {
    console.warn(`Tenant "${tenantId}" not found, falling back to syndicate`);
    return tenants.syndicate;
  }
  
  return tenant;
}

// Get CSS variables for the current tenant's theme
export function getTenantCSSVariables(tenant: TenantConfig): React.CSSProperties {
  const { customization } = tenant;
  
  return {
    "--primary": customization.primary,
    "--secondary": customization.secondary,
    "--tertiary": customization.tertiary,
    "--neutral": customization.neutral,
    "--wash": customization.wash,
    "--line": customization.line,
    "--positive": customization.positive,
    "--negative": customization.negative,
    "--brand-primary": customization.brandPrimary,
    "--brand-secondary": customization.brandSecondary,
  } as React.CSSProperties;
}

