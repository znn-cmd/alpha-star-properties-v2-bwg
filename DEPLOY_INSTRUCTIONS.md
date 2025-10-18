# 🚀 Инструкции по деплою ALPHA STAR Properties

## 📋 Подготовка к деплою

### 1. Создание GitHub репозитория

1. Перейдите на [GitHub](https://github.com)
2. Нажмите "New repository"
3. Название: `alpha-star-properties-v2-bwg`
4. Описание: `ALPHA STAR Real Estate Website - Premium Dubai Properties`
5. Выберите "Public" или "Private"
6. **НЕ** добавляйте README, .gitignore или лицензию (они уже есть)
7. Нажмите "Create repository"

### 2. Подключение локального репозитория к GitHub

Выполните команды в терминале:

```bash
# Добавьте remote origin (замените YOUR_USERNAME на ваш GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/alpha-star-properties-v2-bwg.git

# Переименуйте основную ветку в main (если нужно)
git branch -M main

# Запушьте код на GitHub
git push -u origin main
```

## 🌐 Деплой на Vercel

### Вариант 1: Через веб-интерфейс Vercel (Рекомендуется)

1. Перейдите на [Vercel](https://vercel.com)
2. Войдите в аккаунт или зарегистрируйтесь
3. Нажмите "New Project"
4. Импортируйте репозиторий `alpha-star-properties-v2-bwg`
5. Настройте проект:
   - **Project Name**: `alpha-star-properties-v2-bwg`
   - **Framework Preset**: Next.js
   - **Root Directory**: `./` (по умолчанию)
   - **Build Command**: `npm run build` (по умолчанию)
   - **Output Directory**: `.next` (по умолчанию)

6. Нажмите "Deploy"

### Вариант 2: Через Vercel CLI

```bash
# Установите Vercel CLI
npm i -g vercel

# Войдите в аккаунт
vercel login

# Деплой
vercel --prod

# Следуйте инструкциям:
# - Set up and deploy? Y
# - Which scope? [ваш аккаунт]
# - Link to existing project? N
# - Project name: alpha-star-properties-v2-bwg
# - Directory: ./
```

## ⚙️ Настройка переменных окружения

После деплоя добавьте переменные окружения в Vercel:

1. Перейдите в Dashboard проекта на Vercel
2. Откройте Settings → Environment Variables
3. Добавьте переменные:

```
NEXT_PUBLIC_SITE_URL = https://alpha-star-properties-v2-bwg.vercel.app
SITE_URL = https://alpha-star-properties-v2-bwg.vercel.app
```

## 🔧 Дополнительные настройки

### Настройка домена (опционально)

1. В Vercel Dashboard → Settings → Domains
2. Добавьте ваш домен
3. Настройте DNS записи

### Настройка аналитики (опционально)

1. Получите Google Analytics ID
2. Добавьте переменную: `GOOGLE_ANALYTICS_ID = GA_MEASUREMENT_ID`

## 📱 Проверка деплоя

После успешного деплоя проверьте:

- ✅ Главная страница загружается
- ✅ Все страницы работают
- ✅ Изображения отображаются
- ✅ Формы работают
- ✅ Мобильная версия
- ✅ SEO метаданные

## 🎯 Результат

Ваш сайт будет доступен по адресу:
**https://alpha-star-properties-v2-bwg.vercel.app**

## 🆘 Поддержка

При возникновении проблем:

1. Проверьте логи в Vercel Dashboard
2. Убедитесь, что все переменные окружения настроены
3. Проверьте, что все зависимости установлены

---

**Удачи с деплоем! 🚀**
