export type Route =
  | { name: 'home' }
  | { name: 'level'; id: string }
  | { name: 'result'; id: string; mistakes: number; hearts: number }
  | { name: 'arcade' }
  | { name: 'glossary' }
  | { name: 'hats' }
  | { name: 'settings' };

export type Nav = {
  go: (r: Route) => void;
  back: () => void;
  replace: (r: Route) => void;
  home: () => void;
};
