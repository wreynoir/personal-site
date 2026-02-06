export type ModalType =
  | 'projects'
  | 'journal'
  | 'books'
  | 'contact'
  | 'blog'
  | 'about'
  | 'photos';

export interface Hotspot {
  /** Unique identifier */
  id: string;
  /** Human-readable label (used for aria-label) */
  label: string;
  /** Which modal to open, or null for non-modal actions */
  modalType: ModalType | null;
  /** SVG polygon points in 1536x1024 design coordinates ("x,y x,y ...") */
  polygon: string;
  /** Sound effect path to play on click */
  sound?: string;
  /** Tooltip text (defaults to label) */
  tooltip?: string;
  /** Special action instead of opening a modal */
  action?: 'toggleTheme';
}

/**
 * Hotspot definitions for the room scene.
 *
 * All polygon coordinates are in the 1536x1024 design space
 * (matching room-day.png / room-night.png pixel dimensions).
 *
 * To refine shapes: open the site, inspect the SVG overlay in dev tools,
 * and adjust the polygon point strings below.
 */
export const hotspots: Hotspot[] = [
  {
    id: 'desk-sketches',
    label: 'Project sketches',
    modalType: 'projects',
    polygon: '461,717 922,717 922,912 461,912',
    sound: '/sounds/click.mp3',
    tooltip: 'View my projects',
  },
  {
    id: 'journal',
    label: 'Leather journal',
    modalType: 'journal',
    polygon: '998,737 1213,737 1213,880 998,880',
    sound: '/sounds/paper-flip.mp3',
    tooltip: 'Read my journal',
  },
  {
    id: 'telephone',
    label: 'Telephone',
    modalType: 'contact',
    polygon: '1275,502 1444,502 1444,656 1275,656',
    tooltip: 'Get in touch',
  },
  {
    id: 'bookshelf',
    label: 'Bookshelf',
    modalType: 'books',
    polygon: '614,72 1259,72 1259,461 614,461',
    sound: '/sounds/creak.mp3',
    tooltip: 'Browse my bookshelf',
  },
  {
    id: 'photo-frame',
    label: 'Photo frame',
    modalType: 'photos',
    polygon: '215,645 369,645 369,829 215,829',
    tooltip: 'View photos',
  },
  {
    id: 'computer',
    label: 'Computer',
    modalType: 'blog',
    polygon: '307,451 553,451 553,697 307,697',
    tooltip: 'Read the blog',
  },
  {
    id: 'bulletin-board',
    label: 'Bulletin board',
    modalType: 'about',
    polygon: '307,123 583,123 583,440 307,440',
    tooltip: 'About me',
  },
  {
    id: 'light-switch',
    label: 'Light switch',
    modalType: null,
    polygon: '1428,338 1505,338 1505,461 1428,461',
    action: 'toggleTheme',
    tooltip: 'Toggle lights',
  },
];
