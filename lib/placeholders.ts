// Генератор заглушек для изображений - ALPHA STAR Design
export const placeholders = {
  property: (id: number) => `/images/placeholders/property-${id}.svg`,
  team: (id: number) => `/images/placeholders/team-${id}.svg`,
  article: (id: number) => `/images/placeholders/article-${id}.svg`,
  area: (name: string) => `/images/placeholders/area-${name.toLowerCase().replace(/\s+/g, '-')}.svg`,
  hero: (page: string) => `/images/placeholders/hero-${page}.svg`,
  general: '/images/placeholders/general.svg',
};

// Функция для создания data URL заглушки - ALPHA STAR Color Scheme
export function createPlaceholderDataUrl(
  type: 'property' | 'team' | 'article' | 'area' | 'hero' | 'general',
  text?: string
): string {
  // ALPHA STAR Colors - Dark Gold Theme
  const colors = {
    property: '#d3b98a',    // Dark gold background
    team: '#c1a97d',        // Darker gold for team
    article: '#d3b98a',     // Dark gold background
    area: '#d3b98a',        // Dark gold background
    hero: '#d3b98a',        // Dark gold background
    general: '#d3b98a',     // Dark gold background
  };

  const iconColors = {
    property: '#ffffff',    // White icons on dark gold
    team: '#ffffff',        // White icons on dark gold
    article: '#ffffff',     // White icons on dark gold
    area: '#ffffff',        // White icons on dark gold
    hero: '#ffffff',        // White icons on dark gold
    general: '#ffffff',     // White icons on dark gold
  };

  const color = colors[type];
  const iconColor = iconColors[type];
  const displayText = text || 'IMAGE';

  const svg = `
    <svg width="800" height="600" xmlns="http://www.w3.org/2000/svg">
      <rect width="800" height="600" fill="${color}"/>
      <rect x="1" y="1" width="798" height="598" fill="none" stroke="#c1a97d" stroke-width="2"/>
      <g transform="translate(400, 280)">
        <path d="M-30 0l30-25 30 25v30c0 2-2 4-4 4h-52c-2 0-4-2-4-4z" fill="none" stroke="${iconColor}" stroke-width="2.5"/>
        <path d="M-15 34v-20h30v20" fill="none" stroke="${iconColor}" stroke-width="2.5"/>
      </g>
      <text x="400" y="360" font-family="Arial, sans-serif" font-size="12" font-weight="600" fill="#ffffff" text-anchor="middle" letter-spacing="2">
        ${displayText}
      </text>
    </svg>
  `;

  return `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`;
}

