export interface PortfolioIntroController {
  active: boolean;
  startedAt: number;
  attach: () => void;
  reveal: () => void;
  finish: (reason?: string) => void;
}

declare global {
  interface Window { __portfolioIntro?: PortfolioIntroController; }
}
