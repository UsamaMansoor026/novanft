export interface ThemeContextType {
  theme: "light" | "dark";
  toggleTheme: () => void;
}

export interface HeroProps {
  title: string;
  subtitle: string;
  buttonText: string;
  imageUrl: string;
}

export interface NFTCardProps {
  image: string;
  title: string;
  price: string;
  creator?: string; // optional
}

export interface Creator {
  id: number;
  name: string;
  avatar: string;
  earningsEth: number;
}

export interface IHowItWorksStep {
  id: number;
  title: string;
  description: string;
  icon: React.ReactNode;
}

export interface IStat {
  id: number;
  value: string;
  label: string;
}

export interface ITrendingNFT {
  id: number;
  title: string;
  creator: string;
  imageUrl: string;
  price: string;
}

export interface ITestimonial {
  id: number;
  name: string;
  role: string;
  avatarUrl: string;
  feedback: string;
}

export interface PricingPlan {
  title: string;
  price: string;
  features: string[];
  buttonText: string;
  popular?: boolean;
}

export interface DocsSection {
  id: string;
  title: string;
  content: string;
}
