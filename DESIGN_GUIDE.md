# AEMETRIA Design System - Руководство по использованию

## Быстрый старт

### Цвета

```tsx
// Primary (текст и основные элементы)
className="text-primary bg-primary"

// Secondary (золотой - кнопки, акценты)
className="text-secondary bg-secondary hover:bg-gold-hover"

// Accent (зеленый - дополнительные акценты)
className="text-green bg-green hover:bg-green-hover"

// Нейтральные
className="bg-light text-subtext border-neutral"
```

### Кнопки

```tsx
// Основная золотая кнопка
<button className="btn btn-primary">
  Click me
  <svg>...</svg> {/* Стрелка */}
</button>

// Зеленая кнопка (для скачивания и т.д.)
<button className="btn btn-green">
  Download
</button>

// Кнопка с границей
<button className="btn btn-outline">
  Learn More
</button>
```

### Карточки

```tsx
// Стандартная карточка
<div className="bg-white b-radius border border-neutral p-6 hover:border-secondary">
  {/* Контент */}
</div>

// Карточка секции
<div className="bg-light-section b-radius border border-neutral p-8">
  {/* Контент */}
</div>
```

### Типографика

```tsx
// Заголовки
<h1 className="title-lg text-primary uppercase tracking-wide">
  Large Title
</h1>

<h2 className="title-md text-primary uppercase tracking-wide">
  Medium Title
</h2>

<h3 className="title-sm text-primary uppercase tracking-wide">
  Small Title
</h3>

// Текст
<p className="text-body text-primary">Regular text</p>
<p className="text-subtext">Secondary text</p>
```

### Формы

```tsx
// Input field
<input
  type="text"
  className="w-full px-4 py-3 bg-white border border-neutral rounded-lg 
             focus:ring-2 focus:ring-secondary focus:border-secondary 
             transition-all outline-none"
/>

// Label
<label className="block text-xs font-semibold text-primary mb-2 
                  uppercase tracking-wider">
  Field Name
</label>

// Select
<select className="w-full px-4 py-3 bg-white border border-neutral rounded-lg 
                   focus:ring-2 focus:ring-secondary focus:border-secondary 
                   transition-all outline-none cursor-pointer">
  <option>Option 1</option>
</select>
```

### Секции

```tsx
// Стандартная секция с отступами
<section className="section">
  <div className="container-custom">
    {/* Контент */}
  </div>
</section>
```

### Навигация

```tsx
// Навигационная ссылка
<Link 
  href="/path"
  className="px-4 py-2 text-primary hover:text-secondary 
             transition-colors duration-300 font-medium 
             text-sm uppercase tracking-wide"
>
  Link Text
</Link>
```

### Badges и теги

```tsx
// Badge
<span className="px-4 py-1.5 bg-secondary/10 text-secondary 
                 border border-secondary rounded-full text-xs 
                 font-semibold uppercase tracking-wider">
  New
</span>

// Status badge
<span className="px-3 py-1.5 bg-green/10 text-green 
                 border border-green rounded-full text-xs 
                 font-bold uppercase tracking-wider">
  Active
</span>
```

### Таблицы

```tsx
<table className="w-full">
  <thead>
    <tr className="border-b-2 border-neutral">
      <th className="text-left py-4 px-4 text-xs font-bold 
                     text-primary uppercase tracking-wider">
        Column
      </th>
    </tr>
  </thead>
  <tbody>
    <tr className="border-b border-neutral hover:bg-white transition-colors">
      <td className="py-4 px-4 font-semibold text-primary">
        Data
      </td>
    </tr>
  </tbody>
</table>
```

### Иконки и социальные ссылки

```tsx
// Иконка в кружке
<a className="w-11 h-11 border border-neutral hover:border-secondary 
              hover:bg-secondary/5 rounded-full flex items-center 
              justify-center transition-all duration-300 group">
  <Icon className="text-primary group-hover:text-secondary transition-colors" />
</a>
```

### Изображения с placeholder

```tsx
import ImagePlaceholder from '@/components/ImagePlaceholder';

<ImagePlaceholder
  type="property" // или 'team', 'article', 'area', 'general'
  text="Property Image"
  className="w-full h-64"
/>
```

## CSS Переменные

Доступны в `:root`:

```css
--primary-color: #1e1e1e
--gold: #d3b98a
--gold-hover: #c1a97d
--green: #1BA49A
--green-hover: #0E7B73
--grey: #f9f9f9
--subtext: #777979
--btn-bg: #d3b98a
--hover-btn-bg: #c1a97d
--block-bg: #f9f9f9
--hover-block-bg: #eff1f1
```

## Анимации

Все transitions используют `duration-300` для консистентности:

```tsx
className="transition-all duration-300"
className="transition-colors duration-300"
className="transition-transform duration-300"
```

## Hover эффекты

### Для карточек:
```tsx
className="hover:border-secondary hover:shadow-xl transition-all duration-300"
```

### Для кнопок:
```tsx
className="group"
// Внутри:
className="group-hover:translate-x-1 transition-transform"
```

### Для изображений:
```tsx
className="group-hover:scale-105 transition-transform duration-700"
```

## Responsive дизайн

Используйте стандартные Tailwind breakpoints:

```tsx
className="text-sm md:text-base lg:text-lg"
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
className="px-4 sm:px-6 lg:px-8"
```

## Доступность

Всегда добавляйте:
- `aria-label` для кнопок без текста
- `alt` для изображений
- Семантические HTML теги

```tsx
<button aria-label="Close menu" className="...">
  <CloseIcon />
</button>
```

## Примеры использования

### Карточка недвижимости:
```tsx
<div className="group bg-white b-radius overflow-hidden border border-neutral 
                hover:border-secondary hover:shadow-xl transition-all duration-300">
  <div className="relative h-64 bg-light">
    <Image src={image} alt={title} fill className="object-cover" />
  </div>
  <div className="p-6">
    <h3 className="text-lg font-bold text-primary group-hover:text-secondary 
                   transition-colors uppercase tracking-wide">
      {title}
    </h3>
    <button className="btn btn-primary mt-4">
      View Details
      <svg>...</svg>
    </button>
  </div>
</div>
```

### Форма с полями:
```tsx
<form className="bg-light-section b-radius border border-neutral p-8">
  <div className="space-y-5">
    <div>
      <label className="block text-xs font-semibold text-primary mb-2 
                        uppercase tracking-wider">
        Your Name
      </label>
      <input
        type="text"
        className="w-full px-4 py-3 bg-white border border-neutral rounded-lg 
                   focus:ring-2 focus:ring-secondary focus:border-secondary 
                   transition-all outline-none"
      />
    </div>
    <button type="submit" className="w-full btn btn-primary">
      Submit
    </button>
  </div>
</form>
```

---

**Совет**: Для консистентности всегда используйте компоненты из design system вместо создания новых стилей.

