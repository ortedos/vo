# VoiceRoom MVP prototype route map

## Public P0
- `index.html` — главная: позиционирование, роли, сценарий работы, профили, CTA.
- `register.html` — регистрация: email, пароль, роль, отдельные юридические согласия, disabled CTA до согласий.
- `login.html` — вход: default, wrong password, email not confirmed, blocked, reset sent, success.
- `catalog.html` — публичный каталог: фильтры, карточки, active filters, empty/loading/error.
- `profile-public.html` — публичная карточка: только открытые поля, публичные демо, CTA на регистрацию/вход.

## Auth P0
- `lk-dashboard.html` — личный кабинет: статус профиля, заполненность, действия, проекты, приглашения.
- `lk-profile-edit.html` — профиль: основные данные, роли, языки, жанры, голосовые параметры, демо-ссылки.
- `lk-profile-visibility.html` — видимость: публичность профиля, поля, контакты закрыты по умолчанию.

## P1 casting path
- `lk-search.html` — закрытый поиск.
- `lk-specialist.html` — закрытая карточка специалиста.
- `lk-projects.html` — список проектов.
- `lk-project.html` — карточка проекта.
- `lk-project-role.html` — роль проекта.
- `lk-shortlist.html` — short-list.
- `lk-audition.html` — проба.

## Full demonstration path
`index.html → register.html → lk-dashboard.html → lk-profile-edit.html → lk-profile-visibility.html → profile-public.html → catalog.html → lk-search.html → lk-project.html → lk-shortlist.html → lk-audition.html`


## P2 admin cabinet
- `admin-dashboard.html` — кабинет администратора: обзор очередей, рисков и ключевых метрик.
- `admin-users.html` — пользователи, группы и блокировки.
- `admin-profiles.html` — модерация профилей и контроль публичности.
- `admin-organizations.html` — организации и участники.
- `admin-projects.html` — административный обзор проектов.
- `admin-dictionaries.html` — справочники Highload-блоков.
- `admin-legal.html` — юридические документы и версии.
- `admin-consents.html` — журнал согласий.
- `admin-eventlog.html` — EventLog.

## Extended admin path
`lk-dashboard.html → admin-dashboard.html → admin-profiles.html → admin-legal.html → admin-consents.html → admin-eventlog.html`


## UX поиска специалистов v1

Добавлен сценарий поиска от рабочей задачи: проект → роль → требования → объясненные кандидаты → сравнение → short-list → проба. Подробности: `SEARCH_UX_V1.md`.


## V5 social network layer

- `pulse.html` — публичная активность индустрии.
- `lk-pulse.html` — активность в личном кабинете.
- `lk-tasks.html` — подходящие роли в проектах.
- `lk-task.html` — карточка роли в проекте и отклик.
- `lk-responses.html` — мои отклики и коммуникация.
- `ui-states.html` — отдельная техническая страница состояний интерфейса.


Legacy: `

## v7 demo clean

Пользовательский показ ведется через `index.html`, `pulse.html`, `catalog.html`, публичные профили, ЛК, роли в проектах, отклики, поиск, проект, short-list и пробу. Старые страницы активности оставлены только как legacy-переходы. Админка и `ui-states.html` не входят в маршрут для первых пользователей.
