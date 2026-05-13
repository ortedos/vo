# VoiceRoom frontend prototype

# VoiceRoom — продающий MVP HTML-прототип

Назначение: показать инвестору, команде и первым пользователям полный путь VoiceRoom: главная → регистрация → личный кабинет → профиль → видимость → публичная карточка → каталог → закрытый поиск → проект → short-list → проба.

## Как открыть
Откройте локально `frontend-prototype/index.html`.

## Обязательные страницы
- `index.html`
- `register.html`
- `login.html`
- `lk-dashboard.html`
- `lk-profile-edit.html`
- `lk-profile-visibility.html`
- `catalog.html`
- `profile-public.html`
- `lk-search.html`
- `lk-specialist.html`
- `lk-projects.html`
- `lk-project.html`
- `lk-project-role.html`
- `lk-shortlist.html`
- `lk-audition.html`

## Документы
- `PRODUCT_FRAME.md` — анализ, концепция, позиционирование, тексты, CTA, спитчи, улучшения.
- `ACCEPTANCE_CHECKLIST.md` — чек-лист приемки.
- `frontend-prototype/README.md` — техническое описание прототипа.
- `frontend-prototype/ROUTE_MAP.md` — карта страниц и сквозной путь.

## Стек
Bootstrap 5.3, custom CSS, CSS-переменные VoiceRoom, классы `vr-*`, vanilla JS, без SPA и без React/Vue.

## Prototype-only
В прототипе могут быть демонстрационные ссылки между статическими HTML-файлами. Перед переносом в Bitrix удалить элементы с `data-prototype-only="true"` и заменить статические ссылки маршрутами/компонентами Bitrix.

## Ограничения
- Все данные демонстрационные.
- Юридические тексты требуют проверки юристом.
- Прототип не содержит backend-логики и реальной проверки прав.
- Ссылки на медиа смоделированы как UI, тяжелые медиа не хранятся в прототипе.

---

# VoiceRoom демонстрационный прототип v6

## Назначение

P0-прототип проверяет 7 ключевых страниц: `index.html`, `register.html`, `lk-dashboard.html`, `lk-profile-edit.html`, `lk-profile-visibility.html`, `catalog.html`, `profile-public.html`. Остальные страницы включены как расширение для сквозной навигации и подготовки P1/P2.

## Новые / измененные файлы

Все HTML-файлы в архиве обновлены или проверены в рамках v6. Добавлен `lk-notifications.html`. Изменены `assets/css/components.css`, `assets/js/app.js`, `assets/js/filters.js`, `README.md`.

## Подключенные CSS

- `assets/css/bootstrap.min.css` — инфраструктурная сетка и базовые компоненты.
- `assets/css/tokens.css` — переменные VoiceRoom.
- `assets/css/base.css` — базовая типографика и контейнеры.
- `assets/css/layout.css` — публичный layout.
- `assets/css/components.css` — компоненты, LK-layout, states, доступность.
- `assets/css/pages.css` — page-specific блоки.
- `assets/css/responsive.css` — адаптивность.

## Подключенные JS

- `assets/js/app.js` — мобильное меню, states, модалки, toast, уведомления.
- `assets/js/forms.js` — клиентская проверка форм и юридических согласий.
- `assets/js/filters.js` — фильтры каталога.
- `assets/js/bootstrap.bundle.min.js` — Bootstrap 5.3 bundle.

## Подключенные картинки

Локальные SVG в `assets/img/`: hero-студия, wave-pattern, аватары специалистов, demo-wave, portfolio-card, empty-state. Внешние URL для изображений не используются.

## Prototype-only элементы

Кнопка `ЛК` в публичной шапке помечена `data-prototype-only="true"` и классом `vr-prototype-only`. Перед переносом в Bitrix удалить быстрые переходы на статические HTML-файлы и заменить их реальными маршрутами/условиями авторизации.

## Интерактивные элементы

- публичное мобильное меню;
- LK-уведомления как popover + отдельная страница;
- отдельная техническая страница ui-states.html;
- toast-уведомления;
- модальные окна с ARIA;
- фильтры каталога: поиск, роль, язык, жанр, город, тип голоса, наличие демо;
- юридические consent checkbox с `data-document-code`, `data-document-version`, `data-consent-scope`.

## Состояния страниц

- `login.html`: default, loading, wrong password, email not confirmed, blocked, password reset sent, success.
- `catalog.html`: loading results, no results, filters active, reset filters, pagination, error.
- `profile-public.html`: active profile, public demo available, closed materials hidden, portfolio empty, guest CTA.
- `lk-profile-edit.html`: draft saved, validation error, pending moderation, publication blocked by missing consent.
- `lk-profile-visibility.html`: public/private, contacts closed by default, warning before contacts open.
- `lk-profile-demo.html`: valid VK Video, external link, unsupported link, private visibility, public requires consent.
- `lk-notifications.html`: loading, empty, delivery error.

## Что проверять при приемке

1. Белый текст не появляется на белом фоне.
2. На `/lk/*` используется `vr-lk-topbar / vr-lk-sidebar / vr-lk-main`, а не публичный header.
3. У всех форм есть `id`, `name`, связанный `label for`.
4. Юридические согласия регистрации имеют document code, version и consent scope.
5. Каталог содержит полный MVP-набор фильтров.
6. Уведомления открывают popover и ведут на `lk-notifications.html`.
7. Публичная карточка не содержит закрытые контакты, закрытые демо, внутренние статусы и проектную историю.
8. Hero есть только на главной.
9. Нет inline `onclick/onchange/onsubmit/oninput`.
10. Зоны будущих компонентов помечены комментариями `component: voiceroom:*` на ключевых страницах.

## Перенос в Bitrix

Публичный header/footer переносить в `/local/templates/voiceroom/header.php` и `footer.php`. Закрытую зону переносить как отдельный layout с `vr-lk-topbar`, `vr-lk-sidebar`, `vr-lk-main`. Компонентные зоны: `voiceroom:profile.card`, `voiceroom:profile.list`, `voiceroom:catalog.filter`, `voiceroom:profile.visibility`, `voiceroom:demo.list`, `voiceroom:legal.consent`.

## Обновление по PRODUCT_FRAME.md

- Реализованы продуктовые тексты и сценарии из `PRODUCT_FRAME.md` на главной, role-страницах и странице «О проекте».
- В публичном `vr-header` на всех публичных HTML-страницах добавлен переход `Личный кабинет`.
- В `vr-lk-topbar` на всех страницах личного кабинета добавлен переход `Публичный сайт`.
- В ЛК также добавлен sidebar-переход `Публичная часть сайта`.
- Для production в Bitrix переход в ЛК из публичной шапки должен показываться по состоянию авторизации.



## P2 admin cabinet

Добавлен отдельный закрытый административный слой:

- `admin-dashboard.html` — обзор администрирования и очередь модерации.
- `admin-users.html` — пользователи и системные группы.
- `admin-profiles.html` — модерация профилей, trusted, скрытие и блокировка.
- `admin-organizations.html` — организации и участники.
- `admin-projects.html` — проекты, роли и кандидаты с административным обзором.
- `admin-dictionaries.html` — справочники Highload-блоков.
- `admin-legal.html` — юридические документы и версии.
- `admin-consents.html` — журнал согласий.
- `admin-eventlog.html` — журнал событий.

Админ-зона использует `vr-lk-topbar`, `vr-lk-sidebar`, `vr-lk-main`, но имеет отдельную навигацию администрирования и отдельный CSS `assets/css/admin.css`. На всех страницах ЛК добавлена ссылка `Админка` с `data-role-required="ADMIN"`; в production ее нужно показывать только администраторам.


## UX поиска специалистов v1

Добавлен сценарий поиска от рабочей задачи: проект → роль → требования → объясненные кандидаты → сравнение → short-list → проба. Подробности: `SEARCH_UX_V1.md`.


## v5 — социальная сеть индустрии

Добавлены активность индустрии, роли в проектах для откликов, страница отклика, мои отклики, коммуникация по проекту и отдельная техническая страница `ui-states.html`. Рабочие страницы очищены от блоков UI states.


## V6 Pulse

Стартовая публичная страница живой сети: `pulse.html`.

Показывает открытые роли, проекты в подборе, свежие демо и новых специалистов. Старый файл `

## v7 demo clean

Пользовательский показ ведется через `index.html`, `pulse.html`, `catalog.html`, публичные профили, ЛК, роли в проектах, отклики, поиск, проект, short-list и пробу. Старые страницы активности оставлены только как legacy-переходы. Админка и `ui-states.html` не входят в маршрут для первых пользователей.
