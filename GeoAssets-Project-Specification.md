# GeoAssets — Project Specification

> **وثيقة تعريف المشروع والمتطلبات التجارية والتقنية**  
> **الإصدار:** 1.3 (MVP)  
> **تاريخ الوثيقة:** 10 ديسمبر 2026  
> **نوع المشروع:** Multi-Tenant Geo-Spatial Asset Management Platform

---

## 1. نظرة عامة على المشروع

**GeoAssets** هي منصة لإدارة الأصول المرتبطة بمواقع جغرافية (Geographical Assets). تتيح المنصة للمؤسسات إنشاء حساب خاص بها، ثم إدارة الأصول التابعة لها وتصنيفها وعرض مواقعها على خريطة تفاعلية.

المنصة مصممة لتخدم مؤسسات متعددة (Multi-Tenant Platform). كل مؤسسة لها بيانات مستقلة عن المؤسسات الأخرى، ولا يمكن لمؤسسة الاطلاع على بيانات مؤسسة أخرى أو تعديلها.

### مثال على الأصول التي يمكن إدارتها

- أعمدة إنارة الشوارع (Street Lights).
- المباني والمنشآت (Buildings).
- الطرق (Roads).
- معدات ومرافق البنية التحتية (Infrastructure Equipment).
- أي أصول أخرى يمكن تحديد موقع جغرافي لها.

كل Asset له بيانات وصفية (مثل الاسم والكود والوصف والحالة والتصنيف)، بالإضافة إلى موقع جغرافي يتم عرضه على الخريطة.

### الهدف من الـ MVP

بناء نسخة أولية عملية تسمح للمؤسسة بإدارة Categories وAssets الخاصة بها، وتسمح لمسؤول المنصة بمتابعة جميع المؤسسات والإحصائيات العامة.

لن تكون النسخة الأولى نظام GIS متقدمًا أو نظام صيانة أو تتبعًا لحظيًا؛ التركيز سيكون على التسجيل، وإدارة الأصول، والتصنيفات، والمواقع الجغرافية، ولوحات الإحصائيات الأساسية.

---

## 2. نموذج العمل (Business Model)

### 2.1 المؤسسات (Organizations)

- يمكن لعدد غير محدود من المؤسسات التسجيل في المنصة.
- كل مؤسسة لها سجل مستقل في جدول `organizations`.
- عند تسجيل المؤسسة، ينشئ النظام المؤسسة وأول حساب مستخدم لها بدور `ORGANIZATION_ADMIN`.
- كل مؤسسة لها **Organization Admin واحد فقط** في نطاق الـ MVP.
- كل مؤسسة تدير Categories وAssets الخاصة بها فقط.
- بيانات كل مؤسسة معزولة عن بيانات المؤسسات الأخرى.

### 2.2 أنواع الحسابات (User Roles)

يوجد نوعان فقط من الحسابات في النسخة الأولى:

| Role | الوصف | نطاق الوصول |
|---|---|---|
| `PLATFORM_ADMIN` | مسؤول منصة GeoAssets نفسها | الاطلاع على جميع المؤسسات وبياناتها وإحصائيات المنصة |
| `ORGANIZATION_ADMIN` | المسؤول عن مؤسسة واحدة | إدارة Categories وAssets التابعة لمؤسسته |

**لا يوجد Viewer أو مستخدم عادي في نطاق المشروع الحالي.** كذلك لا يوجد أكثر من Organization Admin واحد للمؤسسة.

#### أ. Platform Admin

هو مسؤول منصة GeoAssets، وليس تابعًا لأي مؤسسة.

يستطيع:

- مشاهدة Dashboard عامة للمنصة.
- معرفة إجمالي عدد المؤسسات المسجلة.
- معرفة إجمالي عدد حسابات المستخدمين.
- معرفة إجمالي عدد Categories.
- معرفة إجمالي عدد Assets.
- استعراض قائمة المؤسسات.
- فتح تفاصيل أي مؤسسة.
- مشاهدة بيانات المؤسسة والـ Organization Admin الخاص بها.
- مشاهدة Categories وAssets التابعة للمؤسسة.
- مشاهدة إحصائيات كل مؤسسة بصورة منفصلة.

في الـ MVP، دور Platform Admin هو **المراقبة والاطلاع على بيانات المنصة والمؤسسات**. لا نفترض تلقائيًا أنه يستطيع تعديل Assets أو Categories نيابةً عن المؤسسات؛ أي صلاحيات إدارية إضافية على المؤسسات تحتاج قرارًا منفصلًا.

حساب Platform Admin يتم إنشاؤه بشكل آمن من خلال Seed/إعداد إداري وقت تجهيز النظام، وليس من خلال تسجيل المؤسسات العام.

#### ب. Organization Admin

هو أول مستخدم يتم إنشاؤه عند تسجيل المؤسسة، وهو المسؤول الوحيد عن إدارة بياناتها في الـ MVP.

يستطيع:

- تسجيل الدخول والخروج.
- مشاهدة Dashboard الخاصة بمؤسسته.
- مشاهدة إحصائيات المؤسسة وأصولها.
- إنشاء Category جديدة.
- عرض Categories.
- تعديل Category.
- حذف Category، بشرط ألا تكون مرتبطة بأصول؛ أو بعد معالجة الأصول المرتبطة بها.
- إنشاء Asset جديد.
- عرض قائمة Assets.
- عرض تفاصيل Asset.
- تعديل Asset.
- حذف Asset.
- تحديد موقع Asset على الخريطة عند إنشائه أو تعديله.
- مشاهدة Assets التابعة لمؤسسته على الخريطة التفاعلية.

لا يستطيع Organization Admin الاطلاع على بيانات أي مؤسسة أخرى.

### 2.3 دورة تسجيل المؤسسة (Organization Registration Flow)

1. يفتح ممثل المؤسسة صفحة التسجيل.
2. يدخل بيانات المؤسسة الأساسية، مثل اسم المؤسسة والبريد الإلكتروني.
3. يدخل بيانات حساب المسؤول الأول، مثل الاسم والبريد الإلكتروني وكلمة المرور.
4. يتحقق النظام من صحة البيانات ومن عدم استخدام البريد الإلكتروني من قبل.
5. ينشئ النظام Organization جديدة.
6. ينشئ النظام User مرتبطًا بالمؤسسة بدور `ORGANIZATION_ADMIN`.
7. يحفظ كلمة المرور بعد عمل Hash لها؛ لا يتم حفظ كلمة المرور كنص صريح.
8. بعد نجاح التسجيل، يستطيع المسؤول تسجيل الدخول إلى مساحة المؤسسة.

يجب تنفيذ إنشاء المؤسسة وأول مستخدم داخل Database Transaction؛ حتى لا يتم إنشاء مؤسسة بدون حساب مسؤول أو العكس.

### 2.4 دورة إدارة الأصول (Asset Management Flow)

1. يسجل Organization Admin الدخول.
2. ينشئ Categories التي تحتاجها المؤسسة.
3. يفتح صفحة إضافة Asset.
4. يدخل اسم الأصل وكوده ووصفه وحالته.
5. يختار Category من Categories التابعة لمؤسسته.
6. يحدد موقع الأصل عن طريق إدخال الإحداثيات أو اختيار نقطة على الخريطة.
7. يحفظ النظام الأصل مع `organization_id` الخاص بالمستخدم.
8. يظهر الأصل في قائمة الأصول وعلى الخريطة.

### 2.5 عزل بيانات المؤسسات (Tenant Data Isolation)

هذا شرط أساسي في المشروع، وليس مجرد فلتر في واجهة المستخدم.

- كل User من نوع `ORGANIZATION_ADMIN` مرتبط بمؤسسة واحدة.
- كل Category مرتبطة بمؤسسة واحدة.
- كل Asset مرتبط بمؤسسة واحدة وCategory واحدة.
- جميع طلبات Organization Admin يتم تقييدها باستخدام `organization_id` المستخرج من بيانات المستخدم الموثقة بعد التحقق من JWT.
- لا يعتمد الـ Backend على `organization_id` المرسل من الـ Frontend لتحديد المؤسسة الحالية.
- يجب التحقق عند إنشاء أو تعديل Asset أن الـ Category المختارة تابعة لنفس المؤسسة.
- يجب منع الوصول إلى سجلات مؤسسة أخرى حتى لو حاول المستخدم تخمين UUID الخاص بها.

---

## 3. نطاق المشروع (MVP Scope)

### 3.1 Features داخل النطاق

#### Platform Admin

- تسجيل دخول Platform Admin.
- Platform Dashboard.
- إحصائيات إجمالية للمؤسسات والمستخدمين والـ Categories والـ Assets.
- قائمة المؤسسات.
- صفحة تفاصيل المؤسسة.
- عرض Organization Admin الخاص بالمؤسسة.
- عرض Categories وAssets الخاصة بالمؤسسة.
- إحصائيات منفصلة لكل مؤسسة.

#### Organization Admin

- تسجيل مؤسسة وإنشاء أول Admin.
- تسجيل الدخول والخروج.
- Organization Dashboard.
- Categories CRUD.
- Assets CRUD.
- عرض الأصول على خريطة تفاعلية.
- تحديد وتعديل إحداثيات الأصل.
- البحث والتصفية الأساسية في قائمة الأصول.

#### Geospatial Features

- تخزين موقع الأصل كنقطة جغرافية `Point`.
- عرض نقاط الأصول على الخريطة.
- اختيار موقع الأصل من الخريطة.
- عرض تفاصيل الأصل عند اختيار Marker.
- إرجاع بيانات الخريطة بصيغة GeoJSON عند الحاجة.

### 3.2 خارج النطاق حاليًا (Out of Scope)

لن يتم تنفيذ العناصر التالية في النسخة الأولى:

- Viewer Users أو حسابات قراءة فقط.
- أكثر من Organization Admin للمؤسسة.
- صلاحيات وأدوار قابلة للتخصيص (Custom Roles & Permissions).
- إدارة أوامر الصيانة (Maintenance Work Orders).
- تتبع GPS لحظي أو Real-Time Tracking.
- التحليلات الجغرافية المتقدمة (Advanced GIS Analysis).
- رسم وإدارة شبكات الطرق أو المسارات أو المناطق المعقدة (Lines/Polygons).
- تكامل ArcGIS.
- تطبيق Mobile.
- Notifications متقدمة أو Email Workflows.
- AI Features.
- Microservices.
- الاشتراكات والمدفوعات والفوترة.
- إدارة Platform Admin للمؤسسات أو تعديل أصولها نيابةً عنها، ما لم يتم الاتفاق على ذلك لاحقًا.

---

## 4. المتطلبات الوظيفية (Functional Requirements)

### 4.1 Authentication

- يستطيع Organization التسجيل وإنشاء حساب المسؤول الأول.
- يستطيع المستخدم تسجيل الدخول باستخدام البريد الإلكتروني وكلمة المرور.
- يعيد الـ Backend JWT Access Token بعد نجاح تسجيل الدخول.
- يرسل الـ Frontend الـ Access Token في كل طلب محمي داخل Header باسم `Authorization` وبالصيغة `Bearer <token>`.
- يستطيع المستخدم تسجيل الخروج من واجهة التطبيق.
- يجب حماية Endpoints باستخدام Authentication Guard.
- يجب استخدام Role Guard/Decorator للتحقق من صلاحية `PLATFORM_ADMIN` أو `ORGANIZATION_ADMIN`.

### 4.2 Categories

كل Category يجب أن تكون تابعة لمؤسسة واحدة.

العمليات المطلوبة:

- `Create Category`
- `Get Categories`
- `Get Category Details` (اختياري حسب احتياج الواجهة)
- `Update Category`
- `Delete Category`

حقول Category الأساسية:

- `id`
- `organization_id`
- `name`
- `description` (اختياري)
- `created_at`
- `updated_at`

قواعد العمل:

- لا يمكن إنشاء Category باسم مكرر داخل نفس المؤسسة (يوصى بفرض Unique Constraint على `organization_id + name`).
- يمكن لمؤسستين مختلفتين استخدام اسم Category نفسه.
- لا يمكن ربط Asset بـ Category تابعة لمؤسسة أخرى.
- يوصى بمنع حذف Category إذا كانت مرتبطة بـ Assets، إلا بعد نقل الأصول إلى Category أخرى أو حذفها.

### 4.3 Assets

كل Asset يجب أن يكون تابعًا لمؤسسة واحدة وCategory واحدة.

العمليات المطلوبة:

- `Create Asset`
- `Get Assets` مع Pagination.
- `Get Asset Details`
- `Update Asset`
- `Delete Asset`
- `Get Assets for Map`

حقول Asset الأساسية:

- `id`
- `organization_id`
- `category_id`
- `created_by`
- `name`
- `code`
- `description` (اختياري)
- `status`
- `location`
- `created_at`
- `updated_at`

الحالات الأولية المقترحة:

- `ACTIVE`
- `INACTIVE`
- `UNDER_MAINTENANCE`

قواعد العمل:

- `code` يكون فريدًا داخل المؤسسة الواحدة (Unique per Organization).
- يمكن لمؤسستين مختلفتين استخدام نفس Asset Code.
- `created_by` يشير إلى Organization Admin الذي أنشأ الأصل.
- لا يجوز أن تكون Category الخاصة بالأصل تابعة لمؤسسة أخرى.
- يجب أن يكون الموقع صالحًا عند إنشاء الأصل، إذا كان الموقع مطلوبًا في نموذج الأصل.

### 4.4 Organization Dashboard

تعرض Dashboard المؤسسة إحصائيات تخص المؤسسة الحالية فقط، مثل:

- إجمالي عدد الأصول.
- عدد الأصول النشطة.
- عدد الأصول غير النشطة.
- عدد الأصول تحت الصيانة.
- عدد Categories.
- أحدث الأصول المضافة.

### 4.5 Platform Dashboard

تعرض Dashboard المنصة إحصائيات على مستوى جميع المؤسسات، مثل:

- إجمالي عدد المؤسسات.
- إجمالي عدد المستخدمين.
- إجمالي عدد Categories.
- إجمالي عدد Assets.
- عدد الأصول حسب الحالة.
- أحدث المؤسسات المسجلة.
- قائمة المؤسسات مع عدد Categories وAssets وبيانات Organization Admin.

بما أن كل مؤسسة لها Organization Admin واحد فقط في الـ MVP، فإن عدد Organization Admins النشطين يساوي عدد المؤسسات التي لديها حساب Admin صالح. يجب أن تكون طريقة احتساب الحسابات موحدة وواضحة.

---

## 5. تصميم قاعدة البيانات (Database Design)

قاعدة البيانات الأساسية هي PostgreSQL مع إضافة PostGIS للتعامل مع البيانات الجغرافية.

### 5.1 الجداول الأساسية

#### `organizations`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary Key |
| `name` | VARCHAR | اسم المؤسسة |
| `email` | VARCHAR | بريد المؤسسة أو بريد التواصل |
| `created_at` | TIMESTAMP | تاريخ الإنشاء |
| `updated_at` | TIMESTAMP | آخر تحديث |

#### `users`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary Key |
| `organization_id` | UUID / NULL | FK إلى organizations؛ يكون NULL لـ Platform Admin |
| `name` | VARCHAR | اسم المستخدم |
| `email` | VARCHAR | Unique على مستوى المنصة |
| `password_hash` | VARCHAR | كلمة المرور بعد التشفير/الـ Hashing |
| `role` | ENUM | `PLATFORM_ADMIN` أو `ORGANIZATION_ADMIN` |
| `created_at` | TIMESTAMP | تاريخ الإنشاء |
| `updated_at` | TIMESTAMP | آخر تحديث |

قيود مهمة:

- `PLATFORM_ADMIN` لا يرتبط بمؤسسة، ولذلك `organization_id = NULL`.
- `ORGANIZATION_ADMIN` يجب أن يكون مرتبطًا بمؤسسة.
- يجب فرض وجود Organization Admin واحد فقط لكل مؤسسة باستخدام Partial Unique Index أو قيد مناسب في PostgreSQL.
- يجب ألا يتم الاعتماد على تحقق Frontend فقط لفرض وجود Admin واحد.

#### `categories`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary Key |
| `organization_id` | UUID | FK إلى organizations |
| `name` | VARCHAR | اسم التصنيف |
| `description` | TEXT / NULL | وصف اختياري |
| `created_at` | TIMESTAMP | تاريخ الإنشاء |
| `updated_at` | TIMESTAMP | آخر تحديث |

يوصى بفرض Unique Constraint على `(organization_id, name)` لمنع تكرار اسم Category داخل المؤسسة نفسها.

#### `assets`

| Column | Type | Notes |
|---|---|---|
| `id` | UUID | Primary Key |
| `organization_id` | UUID | FK إلى organizations |
| `category_id` | UUID | FK إلى categories |
| `created_by` | UUID | FK إلى users |
| `name` | VARCHAR | اسم الأصل |
| `code` | VARCHAR | كود الأصل |
| `description` | TEXT / NULL | وصف اختياري |
| `status` | ENUM / VARCHAR | حالة الأصل |
| `location` | GEOMETRY(Point, 4326) | الموقع الجغرافي |
| `created_at` | TIMESTAMP | تاريخ الإنشاء |
| `updated_at` | TIMESTAMP | آخر تحديث |

يوصى بفرض Unique Constraint على `(organization_id, code)`.

### 5.2 العلاقات (Relationships)

- Organization واحدة لديها Many Users، لكن يوجد Organization Admin واحد فقط في نطاق الـ MVP.
- Organization واحدة لديها Many Categories.
- Organization واحدة لديها Many Assets.
- Category واحدة لديها Many Assets.
- كل Asset يتبع Category واحدة.
- User واحد يمكنه إنشاء Many Assets من خلال `created_by`.
- Platform Admin ليس تابعًا لأي Organization.

### 5.3 ER Diagram

```mermaid
erDiagram
    ORGANIZATIONS ||--o{ USERS : has
    ORGANIZATIONS ||--o{ CATEGORIES : owns
    ORGANIZATIONS ||--o{ ASSETS : owns
    CATEGORIES ||--o{ ASSETS : classifies
    USERS ||--o{ ASSETS : creates

    ORGANIZATIONS {
        uuid id PK
        varchar name
        varchar email
        timestamp created_at
        timestamp updated_at
    }

    USERS {
        uuid id PK
        uuid organization_id FK
        varchar name
        varchar email UK
        varchar password_hash
        enum role
        timestamp created_at
        timestamp updated_at
    }

    CATEGORIES {
        uuid id PK
        uuid organization_id FK
        varchar name
        text description
        timestamp created_at
        timestamp updated_at
    }

    ASSETS {
        uuid id PK
        uuid organization_id FK
        uuid category_id FK
        uuid created_by FK
        varchar name
        varchar code
        varchar description
        varchar status
        geometry location
        timestamp created_at
        timestamp updated_at
    }
```

> ملاحظة تنفيذية: ERD يوضح العلاقات العامة. يجب أيضًا فرض أن `assets.category_id` و`assets.organization_id` يشيران إلى Category والمؤسسة نفسيهما. يمكن ضمان ذلك بتحقق Service Layer، ويفضل دعمه بقيد Composite Foreign Key في قاعدة البيانات.

### 5.4 التعامل مع المواقع الجغرافية

- يتم تفعيل PostGIS Extension في PostgreSQL.
- يتم تخزين موقع الأصل في عمود `location` من النوع `geometry(Point, 4326)`.
- نظام الإحداثيات المستخدم هو WGS 84 / SRID 4326.
- عند التعامل مع GeoJSON، ترتيب الإحداثيات يكون `[longitude, latitude]`.
- يوصى بإنشاء Spatial Index على عمود `location` باستخدام GiST لتحسين الاستعلامات الجغرافية.
- يمكن استخدام `ST_AsGeoJSON` لإرجاع بيانات الأصول على هيئة GeoJSON.
- النسخة الأولى تحتاج Point فقط، ولا تحتاج LineString أو Polygon.

---

## 6. Technology Stack

كل المشروع سيستخدم **TypeScript** في الـ Frontend والـ Backend. واجهة التطبيق ومحتواه موجهان للعربية فقط في نطاق الـ MVP، مع اتجاه RTL على مستوى التطبيق بالكامل.

### 6.1 Monorepo & Tooling

| Technology | الاستخدام |
|---|---|
| Turborepo | إدارة وتشغيل وبناء تطبيقات وحزم الـ Monorepo |
| npm Workspaces | إدارة Dependencies والـ Packages داخل الـ Monorepo باستخدام npm |
| TypeScript | اللغة الأساسية في كل التطبيقات والحزم |
| Node.js | Runtime لتطبيق NestJS وأدوات البناء |

هيكل المشروع المقترح:

```text
geoassets/
├── apps/
│   ├── web/                         # React + Vite Frontend
│   └── api/                         # NestJS 12 Backend
│
├── packages/
│   ├── design-system/               # Meridian tokens, theme and styles
│   ├── shared-types/                # Shared API/domain types عند الحاجة
│   └── config/                      # Shared TypeScript and tooling configs
│
├── package.json                   # Root package + npm workspaces
├── package-lock.json              # npm lockfile
├── turbo.json
├── compose.yaml                   # Docker Compose configuration (details during implementation)
├── .env.example                   # Environment variables template
└── tsconfig.json
```

#### npm Workspaces Configuration

سيتم استخدام **npm** كـ Package Manager للمشروع، وليس pnpm. يعتمد الـ Monorepo على npm Workspaces، بينما يتولى Turborepo تشغيل المهام وتنسيقها وتسريعها عن طريق الـ Task Graph والـ Caching.

إعداد Root `package.json` المبدئي:

```json
{
  "name": "geoassets",
  "private": true,
  "packageManager": "npm@<exact-version>",
  "workspaces": [
    "apps/*",
    "packages/*"
  ],
  "scripts": {
    "dev": "turbo run dev",
    "build": "turbo run build",
    "lint": "turbo run lint",
    "typecheck": "turbo run typecheck",
    "test": "turbo run test",
    "test:coverage": "turbo run test:coverage"
  },
  "devDependencies": {
    "turbo": "<pinned-version>"
  }
}
```

- يتم استبدال `<exact-version>` بإصدار npm الفعلي المستخدم في المشروع، مع تثبيته في `packageManager` لتوحيد بيئة الفريق والـ CI.
- يتم استبدال `<pinned-version>` بإصدار Turborepo المستقر الذي يتم تثبيته عند إنشاء المشروع.
- `apps/*` و`packages/*` يتم تعريفهما كـ npm Workspaces من Root؛ لا نحتاج ملف `pnpm-workspace.yaml`.
- يتم الاحتفاظ بملف `package-lock.json` في Git، ويستخدم `npm ci` في بيئات CI لبناء تثبيت متكرر من الـ Lockfile.
- تثبيت حزمة داخل Workspace محدد يتم من Root باستخدام `npm install <package-name> -w apps/web` أو `-w apps/api`، أما أدوات الـ Monorepo فتثبت في Root باستخدام `npm install -D <package-name>`.
- لا تخلط npm مع pnpm أو Yarn في نفس المستودع، ولا تحتفظ بأكثر من Lockfile.

أوامر البداية المتوقعة بعد إنشاء هيكل التطبيقات:

```bash
npm install
npm run dev
npm run build
npm run test
```

ملاحظات:

- يفضّل استخدام Node.js `24.15+` أو `22.22.3+` عند تشغيل NestJS 12 CLI وأوامر التوليد، وفق متطلبات CLI الحالية. تشغيل تطبيق NestJS 12 نفسه يحتاج Node.js `20.19+` أو `22.12+` على خط 22.x على الأقل.
- يفضّل إنشاء تطبيق NestJS 12 بنمط ESM؛ حزم NestJS 12 أصبحت ESM-only، كما أن مشاريع ESM الجديدة تستخدم Vitest افتراضيًا في إعداد الاختبارات.
- لا تتم مشاركة TypeORM Entities أو NestJS DTOs مباشرة مع تطبيق React. يمكن مشاركة Types بسيطة ومحايدة في `shared-types` عند وجود حاجة فعلية لذلك.
- يدار تشغيل التطبيقات والاختبارات والبناء من Root عبر Turborepo Tasks.

### 6.1.1 Docker

سيتم استخدام **Docker** ضمن البنية التقنية للمشروع لتشغيل الخدمات المعتمدة على Containers وتوحيد بيئة التطوير والتشغيل. وسيُستخدم **Docker Compose** لتعريف وإدارة الخدمات التي تحتاج إلى العمل معًا، وعلى رأسها PostgreSQL مع PostGIS.

تفاصيل ملفات Docker وكيفية بناء وتشغيل الـ Containers سيتم تحديدها أثناء مرحلة التنفيذ، ولا تتضمن هذه الوثيقة خطوات تثبيت Docker أو إعداد نظام تشغيل معين أو أوامر تشغيله.

### 6.2 Frontend

| Technology | الاستخدام |
|---|---|
| React | بناء واجهة المستخدم |
| Vite | Development Server وBuild Tool |
| TypeScript | كتابة كود Type-safe |
| Mantine v9 | مكتبة UI Components الأساسية |
| Tailwind CSS v4 | Utility Classes وتنسيق Layouts وCustom UI |
| `@tailwindcss/vite` | دمج Tailwind CSS v4 مع Vite |
| `tailwind-preset-mantine` v4 | ربط Tailwind CSS v4 مع Mantine Theme وCSS Variables |
| `@mantine/form` v9 | إدارة النماذج والتحقق من بياناتها في الواجهة |
| `@mantine/notifications` v9 | عرض إشعارات النجاح والخطأ والتنبيهات |
| TanStack Query | إدارة Server State وجلب البيانات وتخزينها مؤقتًا وإعادة تحديثها |
| Zustand | إدارة Client-side Global State |
| React Router | التنقل بين الصفحات وحماية مسارات الواجهة |
| React Leaflet + Leaflet | عرض الخرائط والتعامل مع Markers والمواقع |
| Vitest + React Testing Library | Unit Tests وIntegration Tests للواجهة |
| Playwright | End-to-End Browser Tests |

#### حزم Mantine المطلوبة

يتم توحيد كل حزم Mantine على الإصدار الرئيسي `9.x`، وعدم خلط إصدارات رئيسية مختلفة:

- `@mantine/core`
- `@mantine/hooks`
- `@mantine/form`
- `@mantine/notifications`

#### دمج Mantine مع Tailwind CSS

سيتم استخدام **Tailwind CSS v4** مع الحزمة التالية:

- `tailwind-preset-mantine` v4 — إصدار الـ preset المخصص لتكامل Tailwind CSS v4، ويدعم Mantine v7 وv8 وv9 حسب Compatibility Matrix بالمستودع.

وظيفة الحزمة هي توفير تكامل بين Tailwind وMantine، بحيث يمكن استخدام Tailwind utility classes مع Mantine theme variables بدل أن يعمل كل نظام ألوان وSpacing بصورة منفصلة.

قواعد الدمج:

- Mantine هو المصدر الأساسي للـ Components وسلوكها وتفاعلاتها.
- Tailwind يستخدم للـ Layout وFlex/Grid وSpacing وResponsive Utilities والتنسيقات المخصصة.
- `tailwind-preset-mantine` يدعم Mantine v9 مع Tailwind CSS v4 حسب جدول التوافق في مستودع الحزمة.
- يستخدم تكوين Tailwind CSS v4 المعتمد على CSS Imports و`@theme`، وليس إنشاء ملف JavaScript config تقليدي دون حاجة.
- لا نكرر استيراد Mantine Core Styles إذا كان preset المستخدم يتضمنها بالفعل.
- يتم استيراد Styles الخاصة بالحزم الإضافية مثل Notifications بعد الـ preset، مع مراعاة تعليمات الحزمة.
- يمنع تكرار نفس القيمة في Mantine Theme وTailwind Theme؛ يتم ربط الاثنين بنفس Meridian Design Tokens.

مثال مبدئي لمكان إعداد CSS، ويُراجع ترتيب الاستيراد النهائي أثناء التنفيذ:

```css
@import "tailwind-preset-mantine";
@import "@mantine/notifications/styles.layer.css";
@import "../../../../packages/design-system/styles/meridian.css";
```

مع React + Vite، يتم إضافة `tailwindcss` و`@tailwindcss/vite` كـ Dev Dependencies وتفعيل Vite plugin الخاص بـ Tailwind CSS v4.

#### مسؤولية إدارة الحالة

سيتم الفصل بين نوعين من الـ State:

- **TanStack Query — Server State:** البيانات القادمة من الـ API، مثل Assets وCategories وإحصائيات Dashboard. يتولى Fetching وCaching وRefetching وMutations.
- **Zustand — Client State:** حالة الواجهة المحلية والعامة، مثل حالة Sidebar، والفلاتر المؤقتة، والـ Selected Asset أو حالة أدوات الخريطة عند الحاجة.

لا يتم تخزين نسخة موازية من بيانات API داخل Zustand لمجرد أنها Global؛ تظل بيانات السيرفر تحت إدارة TanStack Query لتجنب تكرار مصادر الحقيقة.

#### Forms & Notifications

- تستخدم Mantine Form (`@mantine/form`) لإدارة قيم النماذج وحالتها وعمليات Submit والتحقق الأساسي على مستوى الواجهة.
- تستخدم Mantine Notifications (`@mantine/notifications`) لإظهار رسائل نجاح وفشل العمليات والتنبيهات.
- التحقق في Frontend يحسن تجربة الاستخدام، لكنه لا يحل محل DTO Validation في Backend.
- يجب تحميل CSS الخاص بـ Notifications بعد Core Styles أو بعد الـ preset وفق طريقة الدمج المختارة.

### 6.3 Backend

| Technology | الاستخدام |
|---|---|
| NestJS 12.x | Backend Framework |
| TypeScript | لغة البرمجة |
| REST API | التواصل بين Frontend وBackend |
| TypeORM | ORM والتعامل مع قاعدة البيانات |
| `@nestjs/jwt` | إنشاء والتحقق من JWT Access Tokens |
| Passport / JWT Strategy | Authentication Strategy داخل NestJS |
| `class-validator` | التحقق من DTOs |
| `class-transformer` | تحويل Request Payloads إلى DTO Instances وتحويل أنواع البيانات |
| Guards | حماية الـ Endpoints والتحقق من Authentication وRoles |
| NestJS Testing Utilities | تجهيز وحدات الاختبار وDependency Injection للاختبارات |

**إصدار NestJS:** الإصدار الرئيسي المعتمد هو `12.x`. تم التحقق وقت إعداد هذه النسخة من الوثيقة أن الإصدار المنشور هو `12.6.3` بتاريخ 26 نوفمبر 2026. عند التثبيت نستخدم أحدث Patch مستقر من `12.x`، مع توحيد إصدارات حزم `@nestjs/*` وعدم خلط Major Versions.

#### Backend Validation

سيتم استخدام الأدوات الأساسية الموصى بها في NestJS:

- `class-validator` لتعريف Validation Rules داخل DTO Classes.
- `class-transformer` لتحويل Plain Request Objects إلى DTO Instances وتنفيذ التحويلات المطلوبة.
- `ValidationPipe` على مستوى التطبيق.

الإعداد المبدئي المقترح:

```ts
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }),
);
```

### 6.4 Database & Geospatial

| Technology | الاستخدام |
|---|---|
| PostgreSQL | قاعدة البيانات العلائقية الأساسية |
| PostGIS | تخزين والاستعلام عن البيانات الجغرافية |
| TypeORM | ربط NestJS بقاعدة البيانات |
| UUID | معرفات الجداول الأساسية |

### 6.5 Maps

سيتم استخدام:

- `leaflet` — مكتبة الخرائط الأساسية.
- `react-leaflet` — React bindings لاستخدام Leaflet داخل React Components.
- `@types/leaflet` — TypeScript definitions الخاصة بـ Leaflet، وتضاف كـ Dev Dependency لتكامل TypeScript.

المسؤوليات:

- React Leaflet (`react-leaflet`) يعرض الخريطة ويتيح إنشاء Markers وPopups والتعامل مع Map Events.
- Leaflet (`leaflet`) هو محرك الخرائط الذي تستخدمه React Leaflet؛ React Leaflet لا يستبدل Leaflet وإنما يوفر React bindings له.
- يتم استخدام React Leaflet v5.x المتوافق مع إصدار React المختار وقت تنفيذ المشروع، بعد مراجعة Peer Dependencies.
- PostGIS هو المسؤول عن التخزين والاستعلام الجغرافي في الـ Backend؛ Leaflet لا يحل محل PostGIS.
- يمكن استخدام OpenStreetMap-based tiles في التطوير، مع الالتزام بنسبة المصدر وسياسة استخدام مزود الـ Tiles. في بيئة الإنتاج يتم اختيار Tile Provider مناسب للاستخدام الفعلي وحجم الاستخدام.
- النسخة الأولى تحتاج Point فقط، ولا تحتاج LineString أو Polygon.
- يجب تحميل Leaflet CSS وضبط ارتفاع حاوية الخريطة صراحةً.
- يجب مراعاة RTL في أدوات التحكم والـ Panels المحيطة بالخريطة، دون عكس الإحداثيات أو قلب الخريطة جغرافيًا.

### 6.6 Testing Strategy

سيتم تطبيق Unit Tests وIntegration Tests وEnd-to-End Tests على المشروع، مع استخدام أدوات مختلفة حسب طبيعة الـ Frontend والـ Backend.

#### Frontend Testing

| Test Type | Tools | نطاق الاختبار |
|---|---|---|
| Unit | Vitest | Utilities وHooks وFunctions وComponents صغيرة بصورة منفصلة |
| Integration | Vitest + React Testing Library | اختبار تفاعل عدة Components معًا، Forms، User Flows داخل الصفحة، وواجهات مرتبطة بالـ API مع Mocking عند الحاجة |
| End-to-End | Playwright | اختبار سيناريوهات المستخدم في Browser حقيقي من Login وحتى إدارة Categories وAssets والخريطة |

الحزم المقترحة:

- `vitest`
- `@testing-library/react`
- `@testing-library/dom`
- `@testing-library/user-event`
- `@testing-library/jest-dom`
- `jsdom`
- `@playwright/test`

قواعد الاختبار:

- تكتب الاختبارات بناءً على سلوك المستخدم والنتيجة الظاهرة، وليس تفاصيل Implementation الداخلية قدر الإمكان.
- تستخدم React Testing Library لاختبار ما يراه المستخدم ويتفاعل معه.
- يجب أن تشمل الاختبارات حالات Loading وEmpty وError وSuccess.
- يجب اختبار اتجاه RTL والنصوص العربية والنماذج والـ Navigation في المتصفح.
- Playwright مسؤول عن Browser E2E Journeys وليس مجرد Unit Testing.

#### Backend Testing

سيتم الاعتماد على Testing Setup الذي يولده NestJS 12 CLI وفق Module Format المختار:

- في مشاريع ESM الجديدة، يستخدم NestJS Vitest افتراضيًا.
- في مشاريع CommonJS، يستخدم NestJS Jest في إعداد التوليد الافتراضي.
- نوصي باختيار ESM لمشروع NestJS 12 والاحتفاظ بـ Vitest الذي يولده Nest CLI، ما لم يظهر سبب تقني واضح لاختيار CommonJS.
- `@nestjs/testing` يوفر `Test` و`TestingModule` لبناء Modules مع Dependency Injection وعزل Dependencies أو استبدالها أثناء الاختبار.
- يستخدم Supertest لاختبار HTTP Endpoints في اختبارات API/E2E الخاصة بالـ Backend.

| Test Type | Tools | نطاق الاختبار |
|---|---|---|
| Unit | NestJS default test runner + `@nestjs/testing` | Services وControllers وGuards وProviders بصورة معزولة |
| Integration | NestJS test runner + `@nestjs/testing` + Test Database | اختبار تكامل Modules وTypeORM Queries وTransactions وPostGIS queries |
| API E2E | NestJS test setup + Supertest | اختبار HTTP Requests وResponses والـ Authentication والـ Authorization |

ملاحظات:

- تستخدم قاعدة بيانات اختبار منفصلة عن Development وProduction.
- يجب أن تحتوي بيئة الاختبار على PostGIS عند اختبار Spatial Queries فعليًا.
- لا يكفي Mocking لقاعدة البيانات لاختبار Tenant Isolation أو Composite Constraints؛ يجب وجود Integration Tests على قاعدة بيانات حقيقية مخصصة للاختبار.
- اختبارات Playwright End-to-End تختبر رحلة المستخدم كاملة عبر واجهة React والـ API، بينما Supertest يختبر عقود HTTP الخاصة بالـ Backend.

#### Monorepo Test Commands

تضاف Scripts واضحة لكل App ويتم تشغيلها من Root عبر Turborepo، مثل:

- `test` لتشغيل الاختبارات مرة واحدة.
- `test:watch` لتشغيل الاختبارات في وضع المراقبة.
- `test:coverage` لإنتاج Coverage Report.
- `test:e2e` لتشغيل Browser E2E عبر Playwright، أو API E2E داخل Backend وفق اسم Script منفصل وواضح.

### 6.7 اللغة العربية واتجاه RTL

**لغة المنتج في الـ MVP هي العربية فقط.** لا توجد واجهة إنجليزية أو Language Switcher في النسخة الأولى.

المتطلبات:

- كل النصوص الظاهرة للمستخدم تكون بالعربية: Navigation، Buttons، Labels، Forms، Validation Messages، Notifications، Empty States، Error Messages، Dashboard، Tables، وأسماء الإجراءات.
- لغة المستند الأساسي تكون `lang="ar"` واتجاهه `dir="rtl"`.
- يتم إعداد Mantine باستخدام `DirectionProvider` بقيمة `initialDirection="rtl"` داخل Root Application Providers.
- يتم تعيين `dir="rtl"` على عنصر `html` نفسه، وليس على جزء صغير من الصفحة فقط.
- تستخدم CSS Logical Properties مثل `margin-inline-start` و`padding-inline-end` و`inset-inline-start` بدل الاعتماد على `left` و`right` في Layouts العامة.
- تستخدم Tailwind logical utilities عندما تكون متاحة، أو CSS logical properties عند الحاجة؛ لا تكتب اتجاهًا يفترض LTR في Components مشتركة.
- تتم مراجعة Sidebar وMenus وDrawers وModals وTables وPagination وTabs وBreadcrumbs وForm Icons وحالات Empty/Loading في RTL.
- تستخدم `dir="ltr"` أو عزل اتجاه مناسب للقيم التي يجب أن تظل LTR مثل Email وURLs وAsset Codes وUUIDs والإحداثيات وأجزاء الأكواد.
- يجب عرض الإحداثيات بصيغة مفهومة، مع المحافظة على ترتيب GeoJSON `[longitude, latitude]` في تبادل البيانات.
- اللغة العربية لا تعني قلب الخرائط أو تبديل Longitude وLatitude؛ يتم فقط عكس اتجاه عناصر واجهة المستخدم.
- يستخدم Locale عربي مثل `ar-EG` للتواريخ والأرقام الظاهرة للمستخدم، مع عزل المعرفات والأكواد التقنية كقيم LTR عند الحاجة.

### 6.8 Design System — Meridian

سيستخدم المشروع Design System باسم **Meridian**، وهو نظام التصميم الخاص بمنتج GeoAssets. يجب أن تكون كل واجهات Platform Admin وOrganization Admin مبنية على نفس Design Tokens وComponent Rules، مع السماح باختلاف Layout ومحتوى كل مساحة.

#### 6.8.1 المبادئ العامة

- Arabic-first وRTL-first؛ يتم تصميم كل Component من البداية للعمل بالعربية واتجاه RTL.
- واجهة هادئة وعملية مناسبة لتطبيق إدارة أصول وخرائط وبيانات كثيفة.
- ألوان الخرائط والبيانات تكون هادئة حتى تظهر Asset Markers والـ Selected States بوضوح.
- Mantine هو المصدر الأساسي للـ Components، وTailwind CSS يستخدم كطبقة Utility Styling.
- لا تستخدم قيم ألوان أو Spacing عشوائية داخل Components؛ يجب الرجوع إلى Design Tokens.
- لا تنشأ Brand Colors إضافية. أي Tint أو Shade مشتق يجب توثيقه بوضوح على أنه Generated Token.
- يجب أن يكون هناك اتساق بين Mantine Theme وCSS Variables وTailwind Theme.

#### 6.8.2 الهوية والألوان — قيم ثابتة لا يجوز تغييرها

**Signature Colors**

| Token | Hex |
|---|---|
| Deep Teal | `#0E7C7B` |
| Signal Blue | `#2D6CDF` |
| Amber | `#F2A65A` |

**Neutrals**

| Token | Hex |
|---|---|
| Ink | `#0B1F2A` |
| Slate | `#5C6B73` |
| Border | `#D9E1E6` |
| Cloud | `#F7F9FA` |
| Surface | `#FFFFFF` |

**Status Colors**

| Token | Hex |
|---|---|
| Success | `#3F8F5B` |
| Warning | `#C97A1A` |
| Danger | `#C93C2C` |
| Info | `#2D6CDF` |

**Map Colors**

| Token | Hex |
|---|---|
| Water | `#B9DDE8` |
| Land | `#E8DCC8` |
| Boundary | `#5C6B73` |
| Asset | `#0E7C7B` |
| Selected | `#F2A65A` |
| Cluster | `#2D6CDF` |

**Data Visualization Palette — بنفس الترتيب المقترح للسلاسل**

`#2D6CDF` · `#0E7C7B` · `#F2A65A` · `#7A5195` · `#5B8C5A` · `#E4572E` · `#6C8EBF` · `#B08968`

**CSS Token Prefix:** `--geo-`

قواعد استخدام الألوان:

- Deep Teal هو اللون الأساسي للـ Primary Actions وعلامات الأصول الافتراضية.
- Signal Blue يستخدم للـ Links وFocus/Info وClusters.
- Amber يستخدم للـ Selected States والتنبيهات البصرية المحددة، وليس كنص صغير فوق خلفية بيضاء.
- Ink للنص الأساسي والخلفيات الداكنة.
- Slate للنص الثانوي والعناصر المساندة عند تحقيق التباين المطلوب.
- Border يستخدم للفواصل الهادئة فقط؛ لا يعتمد عليه وحده كحدود أساسية لعناصر تفاعلية عندما لا يحقق التباين المطلوب.
- لا تستخدم اللون وحده لشرح حالة الأصل؛ يجب إظهار Label أو Icon أو وصف نصي بجانب اللون.
- لا تستخدم درجات Map Colors كخلفيات قوية تنافس Markers.

#### 6.8.3 Token Architecture

يجب تنظيم الـ Tokens في ثلاث طبقات:

1. **Primitive Tokens:** القيم الأساسية الخام، مثل `color.signature.deep-teal` و`color.neutral.ink` و`space.4`.
2. **Semantic Tokens:** معنى القيمة في الواجهة، مثل `background.canvas` و`text.primary` و`border.default` و`action.primary.background` و`status.success`.
3. **Component Tokens:** القيم المرتبطة بمكونات محددة، مثل `button.primary.background` و`input.border.focus` و`asset-marker.selected.fill`.

قواعد إلزامية:

- Semantic Tokens تشير إلى Primitive Tokens ولا تكرر Hex Values.
- Component Tokens تشير إلى Semantic Tokens قدر الإمكان.
- كل CSS Variable عامة تبدأ بالبادئة `--geo-`.
- أسماء Tokens تكون دلالية وثابتة، ولا ترتبط باسم صفحة أو Feature بعينها.
- يتم توفير Light وDark Semantic Mappings مع الحفاظ على Primitive Palette الثابتة.

#### 6.8.4 ملفات Design Tokens المطلوبة

يتم تجهيز ملفات قابلة للصيانة والتحويل بين CSS وMantine وTailwind وStyle Dictionary:

- CSS Variables للـ Light Theme.
- CSS Variables للـ Dark Theme.
- JSON Tokens بصيغة متوافقة مع Style Dictionary / Design Tokens Community Group format، وتشمل Primitive ثم Semantic ثم Component Tiers.
- Tailwind CSS v4 Theme Variables باستخدام `@theme` وربطها بمتغيرات `--geo-*`، داخل `tailwind.theme.css`.
- Mantine Theme باستخدام `createTheme` وربطه بنفس القيم.
- يجب تسليم Tailwind CSS v4 Theme Configuration بصورة CSS-first. يمكن توفير `tailwind.config.ts` كملف Compatibility اختياري فقط إذا فرضت أداة إضافية ذلك؛ لا يكون هو مصدر القيم الأساسي.

#### 6.8.5 Typography — اقتراح يحتاج موافقة

الاقتراح الأولي:

| الاستخدام | Typeface المقترح | السبب |
|---|---|---|
| UI / Arabic + Latin | IBM Plex Sans Arabic | مناسب للنصوص العربية وواجهات البيانات، وله أشكال واضحة في الأحجام الصغيرة |
| Mono / Codes & Coordinates | IBM Plex Mono | للأكواد والمعرفات والإحداثيات والقيم التقنية ذات العرض الثابت |

قواعد الكتابة:

- Typeface الـ UI يستخدم لجميع النصوص العربية والعناوين والأزرار والجداول.
- Typeface الـ Mono يستخدم فقط للأكواد والإحداثيات والمعرفات التقنية، مع `dir="ltr"` عند الحاجة.
- Modular Type Scale مقترح بنسبة تقارب `1.25`، مع أحجام عملية: `12, 14, 16, 20, 24, 30, 36, 48px`.
- Body text الأساسي `16px`، والنصوص المساعدة لا تقل عادةً عن `12px`.
- Line-height للنصوص العربية يجب أن يوفر مساحة مناسبة لتشكيل الحروف، ويحدد بعد اختبار الخط في الواجهة الفعلية.
- يجب اختبار الأرقام وعلامات الترقيم والنصوص المختلطة عربي/إنجليزي.

**Human sign-off مطلوب:** اعتماد IBM Plex Sans Arabic وIBM Plex Mono نهائيًا أو اختيار بديل قبل تثبيت ملفات الخطوط.

#### 6.8.6 Spacing Scale

يعتمد النظام أساس `4px`، والقيم المقترحة:

`4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80px`.

- كل Padding وGap وMargin داخل Components يرجع لهذه السلم قدر الإمكان.
- يمكن إضافة قيم استثنائية فقط مع سبب موثق.
- كثافة الجداول والخرائط يمكن أن تستخدم Compact Layout، لكن تظل القيم من نفس Scale.

#### 6.8.7 Radius Scale

أربع درجات مقترحة:

| Token | Value | الاستخدام |
|---|---:|---|
| `radius-sm` | 4px | Badges وSmall Controls |
| `radius-md` | 8px | Inputs وButtons |
| `radius-lg` | 12px | Cards وPanels |
| `radius-xl` | 16px | Large Panels وDialogs |

#### 6.8.8 Elevation / Shadows

أربع درجات مقترحة، وتستخدم Shadow مشتقًا من Ink مع Alpha بدلاً من إضافة لون جديد:

| Token | الاستخدام |
|---|---|
| `shadow-0` | Flat surfaces والجداول |
| `shadow-1` | Cards خفيفة وDropdowns صغيرة |
| `shadow-2` | Popovers وFloating Map Controls |
| `shadow-3` | Modals وDrawers |

- لا تستخدم Shadows كبديل عن Border أو Hierarchy واضح.
- تخفف الظلال في Dark Mode، وتستخدم فروق الخلفية والحدود لتوضيح الارتفاع.

#### 6.8.9 Motion Tokens

| Token | Value | الاستخدام |
|---|---:|---|
| `motion-fast` | 100ms | Hover وFocus Feedback |
| `motion-standard` | 180ms | Menus وSmall Transitions |
| `motion-emphasis` | 260ms | Drawers وDialogs وPanels |
| `motion-slow` | 320ms | انتقالات أكبر عند وجود داعٍ |

- تستخدم Ease-out للحركة الداخلة وEase-in للحركة الخارجة عند الحاجة.
- لا تستخدم Motion زخرفية تؤخر مهام إدارة الأصول.
- يجب احترام `prefers-reduced-motion` وتقليل أو إلغاء الحركة غير الضرورية.

#### 6.8.10 Dark Mode Mapping

تبقى Primitive Brand Hexes ثابتة في Light وDark. تتغير Semantic Tokens فقط:

| Semantic Token | Light Mapping | Dark Mapping |
|---|---|---|
| Canvas | Cloud `#F7F9FA` | Ink `#0B1F2A` |
| Surface | Surface `#FFFFFF` | Generated Surface derived from Ink |
| Elevated Surface | Surface `#FFFFFF` | Generated elevated shade derived from Ink |
| Text Primary | Ink `#0B1F2A` | Cloud `#F7F9FA` |
| Text Secondary | Slate `#5C6B73` | Generated readable tint derived from Cloud + Ink |
| Border | Border `#D9E1E6` | Generated subtle border derived from Cloud + Ink |
| Primary Action | Deep Teal `#0E7C7B` | Deep Teal `#0E7C7B` مع Contrast-safe foreground |

أي Dark Surface أو Tint أو Shade يتم إنشاؤه باستخدام Color Mixing من Primitive موجود، ويوسم في ملفات Tokens بأنه **Generated**؛ لا تتم إضافة Brand Hex جديد.

يتم اختيار Color Scheme من `MantineProvider`، وتكون تهيئة الـ Dark Theme جزءًا من Meridian Theme وليس CSS Override عشوائيًا داخل كل Component.

#### 6.8.11 Priority Component Specifications

يجب توثيق الحالات والأحجام والـ Tokens المستخدمة وملاحظات Accessibility لكل Component من القائمة التالية:

| Component | الحالات والأحجام الأساسية | قواعد الاستخدام وAccessibility |
|---|---|---|
| Button | sm / md / lg؛ default / hover / active / focus / disabled / loading | Primary Teal مع نص أبيض، وSecondary وDanger variants؛ يجب أن يكون لكل زر اسم واضح وحالة Focus ظاهرة |
| IconButton | 32 / 40 / 48px؛ نفس حالات Button | يجب توفير `aria-label` عربي يصف الإجراء؛ لا يستخدم Icon وحده دون اسم قابل للوصول |
| Input | sm / md / lg؛ default / focus / filled / error / disabled | Label واضح، وصف مساعد عند الحاجة، وربط Error Text بالحقل عبر `aria-describedby` |
| Select | sm / md / lg؛ closed / open / selected / error / disabled | يدعم لوحة المفاتيح، واسم الحقل، وحالة الاختيار، والـ Error State |
| Checkbox | default / checked / indeterminate / disabled / focus | يجب توفير Label قابل للنقر ومؤشر بصري واضح للحالة |
| Toggle | off / on / disabled / focus | يستخدم للحالات الثنائية فقط؛ يوفر اسمًا واضحًا ويعلن الحالة لقارئ الشاشة |
| Table | default / hover / selected / sorted / loading / empty | استخدام Table Semantics صحيحة، وعناوين أعمدة واضحة، وعدم الاعتماد على اللون وحده لتحديد الصف |
| Card / Panel | default / interactive / selected | تستخدم Surface وBorder وRadius Tokens؛ لا تحول Card إلى عنصر تفاعلي إلا إذا كان له Action واضح |
| Badge / Status Pill | neutral / success / warning / danger / info | يعرض اسم الحالة نصيًا مع اللون؛ يجب تحقيق Contrast مناسب للنص والخلفية |
| Toast | success / warning / danger / info | يستخدم Mantine Notifications؛ رسائل قصيرة بالعربية، مع `role="status"` أو `role="alert"` حسب أهمية الرسالة |
| Modal | default / confirmation / destructive | Dialog Accessible، إدارة Focus، إغلاق بـ Escape عند السماح، واستعادة Focus بعد الإغلاق |
| Tabs | default / active / disabled / focus | دعم التنقل بلوحة المفاتيح، وإظهار التبويب النشط بصريًا وبرمجيًا |
| Map Control Cluster | default / hover / focus / disabled | أزرار مستقلة بأسماء عربية، أهداف لمس مناسبة، وترتيب منطقي داخل RTL |
| Asset Marker | default / selected / cluster / disabled أو unavailable | يستخدم Map Tokens؛ يجب توفير بديل قابل للوصول في قائمة الأصول وعدم الاعتماد على لون Marker وحده |

قواعد Sizes العامة:

- Button وIconButton: ارتفاعات مرجعية `32px` و`40px` و`48px`.
- Input وSelect: الارتفاع الافتراضي المرجعي `40px`، مع مساحات لمس مريحة.
- Map Controls: يفضل ألا يقل هدف اللمس عن `44 × 44px`.
- الأحجام النهائية يتم تحويلها إلى Mantine `sizes` وComponent Tokens داخل Meridian Theme.

#### 6.8.12 Map Visual Rules

- الخريطة يجب أن تبدو هادئة ومخففة الألوان.
- Land يستخدم `#E8DCC8` وWater يستخدم `#B9DDE8`.
- Boundary يستخدم `#5C6B73` ولا ينبغي أن ينافس Markers.
- Asset Marker الافتراضي يستخدم Deep Teal `#0E7C7B`.
- Selected Asset يستخدم Amber `#F2A65A` مع Stroke/Outline واضح مشتق من Token مناسب.
- Clusters تستخدم Signal Blue `#2D6CDF`.
- يجب تمييز Selected Asset بالشكل/الحدود بالإضافة إلى اللون.
- يجب أن توفر الخريطة قائمة بديلة أو Panel للأصول، بحيث يمكن الوصول إلى نفس البيانات دون الاعتماد على التفاعل مع Marker فقط.
- لا يتم تغيير ترتيب الإحداثيات الجغرافية عند تطبيق RTL.

#### 6.8.13 Accessibility — WCAG 2.2 AA Target

الهدف هو الالتزام بـ WCAG AA على الأقل:

- النص العادي: Contrast Ratio لا يقل عن `4.5:1`.
- النص الكبير: Contrast Ratio لا يقل عن `3:1`.
- حدود ومكونات UI المهمة والمؤشرات الرسومية: Contrast لا يقل عن `3:1` عند الحاجة.
- Keyboard Navigation وVisible Focus States لكل عناصر التفاعل.
- Labels وAccessible Names لكل Inputs وIcon Buttons وMap Controls.
- لا تستخدم اللون وحده للتعبير عن Status أو Selected State.

قيم Contrast التالية محسوبة من ألوان الـ Palette الثابتة باستخدام معادلة WCAG؛ وهي أمثلة للاستخدامات المقترحة وليست بديلًا عن فحص كل Component في حالته الفعلية:

| Text / Foreground | Background | Contrast | النتيجة |
|---|---|---:|---|
| Ink `#0B1F2A` | Surface `#FFFFFF` | 16.89:1 | Pass |
| Ink `#0B1F2A` | Cloud `#F7F9FA` | 15.99:1 | Pass |
| Slate `#5C6B73` | Surface `#FFFFFF` | 5.52:1 | Pass |
| Slate `#5C6B73` | Cloud `#F7F9FA` | 5.23:1 | Pass |
| Deep Teal `#0E7C7B` | Surface `#FFFFFF` | 5.01:1 | Pass |
| Signal Blue `#2D6CDF` | Surface `#FFFFFF` | 4.86:1 | Pass |
| White `#FFFFFF` | Deep Teal `#0E7C7B` | 5.01:1 | Pass |
| White `#FFFFFF` | Signal Blue `#2D6CDF` | 4.86:1 | Pass |
| Ink `#0B1F2A` | Amber `#F2A65A` | 8.34:1 | Pass |
| Danger `#C93C2C` | Surface `#FFFFFF` | 5.04:1 | Pass |
| White `#FFFFFF` | Danger `#C93C2C` | 5.04:1 | Pass |
| Ink `#0B1F2A` | Warning `#C97A1A` | 5.05:1 | Pass |
| Success `#3F8F5B` | Surface `#FFFFFF` | 3.97:1 | **Fail** للنص العادي |
| White `#FFFFFF` | Success `#3F8F5B` | 3.97:1 | **Fail** للنص العادي |
| Ink `#0B1F2A` | Success `#3F8F5B` | 4.25:1 | **Fail** للنص العادي |
| Warning `#C97A1A` | Surface `#FFFFFF` | 3.34:1 | **Fail** للنص العادي |
| White `#FFFFFF` | Warning `#C97A1A` | 3.34:1 | **Fail** للنص العادي |
| Amber `#F2A65A` | Surface `#FFFFFF` | 2.02:1 | **Fail** |
| White `#FFFFFF` | Amber `#F2A65A` | 2.02:1 | **Fail** |
| Ink `#0B1F2A` | Deep Teal `#0E7C7B` | 3.37:1 | **Fail** للنص العادي |
| Ink `#0B1F2A` | Signal Blue `#2D6CDF` | 3.48:1 | **Fail** للنص العادي |
| Border `#D9E1E6` | Surface `#FFFFFF` | 1.32:1 | **Fail** كحد تفاعلي أساسي |

معالجات إلزامية للحالات التي لا تحقق Contrast:

- لا يستخدم White Text فوق Amber أو Warning الأصلي.
- يستخدم Ink Text فوق Amber وWarning عند استخدامهما كخلفية.
- لا يستخدم Success الأصلي كنص صغير فوق Surface؛ ينشأ له Generated darker semantic text shade من نفس Primitive ويعاد قياسه قبل الاعتماد.
- لا يستخدم Success الأصلي كخلفية لنص أبيض صغير؛ يستخدم Success Tint بخلفية فاتحة ونص Ink، أو Generated darker Success Shade مع نص أبيض بعد إعادة قياس التباين.
- يستخدم Border `#D9E1E6` للفواصل الزخرفية الهادئة فقط؛ أما حدود Inputs وFocus Indicators والعناصر الأساسية فتستخدم Token أقوى يحقق 3:1 عند الحاجة.
- لا يستخدم Ink Text فوق Deep Teal أو Signal Blue في الأزرار؛ يستخدم Foreground أبيض.
- في Dark Mode، لا يستخدم Deep Teal أو Signal Blue الأصلي كنص صغير فوق Ink؛ تستخدم Semantic Tints مشتقة منهما عند الحاجة، وتفحص قبل الاعتماد.
- أمثلة Mapping داكن قابلة للاستخدام بعد إعادة التحقق: Cloud على Ink `15.99:1`، وCloud على Surface داكن مولّد `#23353F` حوالي `12.03:1`، وText Secondary مولّد من مزج Cloud بنسبة 60% مع Ink على Ink حوالي `6.50:1` وعلى Surface الداكن حوالي `4.89:1`.
- يجب إعادة فحص كل Generated Tints/Shades وكل الحالات الفعلية للأزرار والـ Badges والـ Inputs قبل اعتمادها.

#### 6.8.14 Meridian Usage Documentation

يجب إنشاء صفحة استخدام مختصرة من صفحة واحدة باسم **Meridian Usage Guide** تشمل:

- مبادئ التصميم الأساسية.
- متى نستخدم Deep Teal وSignal Blue وAmber.
- استخدامات الألوان المسموحة والممنوعة.
- قواعد التباين وإمكانية الوصول.
- Map Color Rules وكيفية إبقاء الخريطة هادئة.
- Typography وSpacing وRadius وElevation.
- قواعد استخدام Mantine وTailwind معًا.
- أمثلة Do / Don't.

#### 6.8.15 الملفات المطلوبة عند تنفيذ Meridian

يجب أن يبدأ تسليم Design System بـ **File Tree** واضح، ثم محتوى كل ملف بالكامل. الهيكل المستهدف:

```text
packages/design-system/
├── package.json
├── README.md
├── tokens/
│   ├── primitives.json
│   ├── semantic.light.json
│   ├── semantic.dark.json
│   └── components.json
├── styles/
│   ├── meridian.light.css
│   ├── meridian.dark.css
│   └── meridian.css
├── tailwind/
│   ├── tailwind.theme.css
│   └── tailwind.config.ts      # Optional compatibility only; not primary v4 config
├── mantine/
│   └── theme.ts
├── docs/
│   └── usage.md
└── src/
    └── index.ts
```

التسليم النهائي يجب أن يتضمن CSS Variables للـ Light/Dark، وJSON Tokens متوافقة مع Style Dictionary، وTailwind CSS v4 theme integration، وMantine Theme، ودليل استخدام Meridian. لا يتم اعتبار Design System مكتملًا بمجرد اختيار الألوان أو إنشاء `theme.ts` فقط.

**Human Sign-off مطلوب قبل تثبيت النسخة النهائية:**

1. اعتماد Typeface Pair المقترح.
2. اعتماد Modular Type Scale النهائي بعد معاينة الخط العربي.
3. اعتماد Spacing وRadius وElevation Scales بعد مراجعة أول شاشات.
4. اعتماد تفاصيل Dark Mode بعد معاينة الشاشات الفعلية.
5. مراجعة Generated Status Tints/Shades ونتائج Contrast النهائية.

---

## 7. Backend Architecture

سيتم تنظيم NestJS باستخدام Feature Modules، مع فصل Controller وService وDTO وEntity.

```text
apps/api/src/
├── main.ts
├── app.module.ts
│
├── common/
│   ├── decorators/
│   │   └── roles.decorator.ts
│   ├── guards/
│   │   ├── jwt-auth.guard.ts
│   │   └── roles.guard.ts
│   ├── filters/
│   └── interceptors/
│
├── auth/
│   ├── auth.module.ts
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   ├── strategies/
│   └── dto/
│
├── users/
│   ├── users.module.ts
│   ├── users.service.ts
│   ├── users.controller.ts
│   ├── entities/
│   └── dto/
│
├── organizations/
│   ├── organizations.module.ts
│   ├── organizations.controller.ts
│   ├── organizations.service.ts
│   ├── entities/
│   └── dto/
│
├── categories/
│   ├── categories.module.ts
│   ├── categories.controller.ts
│   ├── categories.service.ts
│   ├── entities/
│   └── dto/
│
├── assets/
│   ├── assets.module.ts
│   ├── assets.controller.ts
│   ├── assets.service.ts
│   ├── entities/
│   └── dto/
│
└── platform/
    ├── platform.module.ts
    ├── platform.controller.ts
    └── platform.service.ts
```

### مسؤوليات الطبقات

- **Controller:** استقبال HTTP Requests وإرجاع Responses.
- **Service:** تنفيذ Business Logic والتحقق من ملكية البيانات ونطاق المؤسسة.
- **DTO:** تحديد شكل البيانات والتحقق من Request Payloads.
- **Entity:** تمثيل جداول قاعدة البيانات باستخدام TypeORM.
- **Guard:** التحقق من هوية المستخدم ودوره قبل السماح بالوصول إلى Endpoint.

### Global Validation

يتم إعداد `ValidationPipe` على مستوى التطبيق باستخدام `class-validator` و`class-transformer`، مع تفعيل خيارات مناسبة مثل:

- `whitelist: true`
- `forbidNonWhitelisted: true`
- `transform: true`

وبذلك يتم التحقق من DTOs وتحويل المدخلات للأنواع المتوقعة، مع رفض الخصائص غير المسموح بها.

---

## 8. Authentication & Authorization

### 8.1 JWT Access Token

- يستخدم النظام JWT Access Token للمصادقة.
- بعد Login ناجح، ينشئ Backend Token يحتوي على Claims أساسية مثل:
  - `sub`: User ID.
  - `role`: User Role.
  - `organizationId`: Organization ID لمستخدم المؤسسة، ويكون غير موجود أو `null` لـ Platform Admin.
- يرسل Frontend التوكن في Header:

```http
Authorization: Bearer <access-token>
```

- يتحقق JWT Strategy من التوقيع والصلاحية.
- يتم استخراج هوية المستخدم ودوره والمؤسسة المرتبط بها من التوكن الموثوق.
- لا يتم الوثوق في `role` أو `organization_id` المرسلين داخل Request Body أو Query Parameters.

**نطاق الإصدار الأول:** Access Token فقط. لا يتم إدخال Refresh Token Flow ضمن الـ MVP إلا إذا تقرر إضافته لاحقًا.

### 8.2 Role Authorization

| Endpoint Scope | PLATFORM_ADMIN | ORGANIZATION_ADMIN |
|---|---:|---:|
| Platform Dashboard | Allow | Deny |
| List All Organizations | Allow | Deny |
| View Any Organization Details | Allow | Deny |
| View Any Organization Categories/Assets | Allow | Deny |
| Own Organization Dashboard | Deny أو حسب تصميم Endpoint منفصل | Allow |
| Own Categories CRUD | Deny | Allow |
| Own Assets CRUD | Deny | Allow |
| Other Organization Categories/Assets | Allow for platform visibility | Deny |

يتم تطبيق الحماية في Backend، وليس بمجرد إخفاء الأزرار أو الصفحات في Frontend.

### 8.3 Password Security

- تخزين Password Hash فقط، وليس كلمة المرور الأصلية.
- استخدام Password Hashing Algorithm مناسب مثل Argon2 أو bcrypt.
- عدم إرجاع `password_hash` في أي API Response.
- استخدام HTTPS في بيئة الإنتاج.
- حفظ JWT Secret في Environment Variables أو Secret Manager، وعدم وضعه داخل Repository.

---

## 9. REST API Design

المسارات التالية مقترحة كبداية، ويمكن تثبيت Naming Convention وAPI Versioning عند التنفيذ.

### 9.1 Authentication & Registration

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `POST` | `/auth/register-organization` | Public | إنشاء Organization وأول Organization Admin |
| `POST` | `/auth/login` | Public | تسجيل الدخول وإرجاع Access Token |
| `GET` | `/auth/me` | Authenticated | بيانات المستخدم الحالي ودوره |

### 9.2 Organization Admin — Categories

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/categories` | Organization Admin | عرض Categories الخاصة بالمؤسسة |
| `POST` | `/categories` | Organization Admin | إنشاء Category |
| `GET` | `/categories/:id` | Organization Admin | تفاصيل Category |
| `PATCH` | `/categories/:id` | Organization Admin | تعديل Category |
| `DELETE` | `/categories/:id` | Organization Admin | حذف Category وفق قواعد الاستخدام |

### 9.3 Organization Admin — Assets

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/assets` | Organization Admin | عرض Assets مع Pagination وFilters |
| `POST` | `/assets` | Organization Admin | إنشاء Asset |
| `GET` | `/assets/:id` | Organization Admin | تفاصيل Asset |
| `PATCH` | `/assets/:id` | Organization Admin | تعديل Asset |
| `DELETE` | `/assets/:id` | Organization Admin | حذف Asset |
| `GET` | `/assets/map` | Organization Admin | بيانات Assets المناسبة للخريطة / GeoJSON |

### 9.4 Organization Admin — Dashboard

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/organization/dashboard/summary` | Organization Admin | إحصائيات المؤسسة الحالية |

### 9.5 Platform Admin

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/platform/dashboard/summary` | Platform Admin | إحصائيات المنصة العامة |
| `GET` | `/platform/organizations` | Platform Admin | قائمة المؤسسات مع Pagination وFilters |
| `GET` | `/platform/organizations/:id` | Platform Admin | تفاصيل مؤسسة |
| `GET` | `/platform/organizations/:id/summary` | Platform Admin | إحصائيات مؤسسة محددة |
| `GET` | `/platform/organizations/:id/admin` | Platform Admin | بيانات Organization Admin |
| `GET` | `/platform/organizations/:id/categories` | Platform Admin | Categories الخاصة بالمؤسسة |
| `GET` | `/platform/organizations/:id/assets` | Platform Admin | Assets الخاصة بالمؤسسة |

### API Design Notes

- يجب استخدام Pagination في Endpoints التي تعرض قوائم كبيرة.
- يجب دعم Search وFilters الأساسية في Assets List.
- يجب توحيد شكل Success وError Responses.
- يجب أن تتحقق Services من صلاحية الوصول إلى السجل المطلوب قبل إرجاعه أو تعديله.
- Platform Endpoints يمكنها اختيار المؤسسة المستهدفة صراحةً من Route Parameter، مع التحقق من أن المستخدم Platform Admin.

---

## 10. Frontend Application Structure

هيكل مقترح لتطبيق React:

```text
apps/web/src/
├── app/
│   ├── router.tsx
│   └── providers/
│       ├── query-provider.tsx
│       ├── mantine-provider.tsx
│       └── direction-provider.tsx
│
├── features/
│   ├── auth/
│   ├── platform-dashboard/
│   ├── organizations/
│   ├── organization-dashboard/
│   ├── categories/
│   ├── assets/
│   └── map/
│
├── components/
│   ├── layout/
│   ├── shared/
│   └── ui/
│
├── lib/
│   ├── api-client.ts
│   └── utils.ts
│
├── stores/
│   └── app.store.ts
│
├── hooks/
├── styles/
│   ├── app.css
│   └── leaflet.css
├── test/
│   ├── setup.ts
│   └── test-utils.tsx
├── types/
└── main.tsx
```

### الواجهات الرئيسية

#### Public

- Organization Registration.
- Login.

#### Platform Admin

- Platform Dashboard.
- Organizations List.
- Organization Details.
- Categories View.
- Assets View.

#### Organization Admin

- Organization Dashboard.
- Categories List / Create / Edit.
- Assets List / Create / Edit / Details.
- Assets Map.

يجب أن تكون واجهات Platform Admin منفصلة منطقيًا عن واجهات Organization Admin، مع استخدام نفس Components المشتركة عندما يكون ذلك مناسبًا.

- يجب أن تكون النصوص الظاهرة في التطبيق بالعربية، وأن يبدأ Root Document بـ `lang="ar"` و`dir="rtl"`.
- يجب وضع `DirectionProvider` و`MantineProvider` و`QueryClientProvider` في ترتيب واضح داخل Application Providers.
- يتم إعداد Vitest وReact Testing Library داخل `test/`، بينما يحتفظ Playwright بإعداداته وملفات Browser E2E في مجلد مستقل مناسب للتطبيق.
- يتم تحميل Leaflet CSS مرة واحدة من نقطة Styles واضحة، مع تحديد ارتفاع Map Container.

---

## 11. Non-Functional Requirements

### Security

- Tenant Isolation مطبق في Backend وDatabase constraints المناسبة.
- Authentication وAuthorization على جميع Endpoints المحمية.
- Password Hashing.
- عدم إظهار بيانات مؤسسة أخرى لمستخدم المؤسسة الحالية.
- Validation للمدخلات في Frontend وBackend، مع اعتبار Backend هو المرجع النهائي.

### Performance

- Pagination لقوائم Assets والمؤسسات.
- Indexes على Foreign Keys وأعمدة البحث المهمة.
- Spatial Index على `assets.location`.
- TanStack Query Caching لتقليل طلبات API المتكررة.
- عدم تحميل كل Markers إذا كان حجم البيانات كبيرًا؛ يمكن إضافة حدود جغرافية أو Pagination للخريطة لاحقًا عند الحاجة.

### Maintainability

- Feature-based Modules في NestJS.
- Feature-based organization في React.
- TypeScript في Frontend وBackend.
- DTOs واضحة لكل عمليات Create وUpdate.
- Database Migrations بدل الاعتماد على Synchronize في الإنتاج.
- Environment Variables للإعدادات الحساسة والمتغيرة بين البيئات.

### Usability

- واجهة Responsive وعربية بالكامل في الـ MVP.
- RTL على مستوى التطبيق بالكامل، مع معالجة القيم التقنية التي تحتاج LTR بشكل منفصل.
- رسائل واضحة باللغة العربية عند نجاح أو فشل العمليات باستخدام Mantine Notifications.
- Loading وEmpty وError States للقوائم والخرائط والـ Dashboards.
- Confirmation قبل حذف Category أو Asset.
- الالتزام بقواعد Meridian Design System وWCAG AA Contrast وKeyboard Accessibility.
- عدم استخدام اللون وحده كوسيلة لعرض حالة الأصل أو تحديده على الخريطة.

---

## 12. مراحل التنفيذ المقترحة

### Phase 1 — Monorepo Setup

- إنشاء Turborepo.
- إعداد npm Workspaces من خلال خاصية `workspaces` في Root `package.json`.
- إنشاء React + Vite App.
- إنشاء NestJS 12 App.
- إعداد TypeScript والـ Shared Configs.
- تجهيز Environment Variables.

### Phase 2 — Database Setup

- إعداد PostgreSQL.
- تفعيل PostGIS.
- إعداد TypeORM.
- إنشاء Entities وMigrations.
- إعداد العلاقات والـ Constraints والـ Indexes.

### Phase 3 — Authentication & Organizations

- Organization Registration.
- إنشاء أول Organization Admin داخل Transaction.
- Login باستخدام JWT Access Token.
- JWT Strategy وAuthentication Guard.
- Roles Guard.
- Seed لحساب Platform Admin.

### Phase 4 — Categories

- Categories CRUD.
- التحقق من Organization Ownership.
- منع تكرار Category داخل المؤسسة.
- التعامل مع حذف Category المرتبطة بأصول.

### Phase 5 — Assets

- Assets CRUD.
- اختيار Category.
- Status Management.
- البحث والتصفية وPagination.
- التحقق من Tenant Isolation.

### Phase 6 — Geospatial Map

- دمج React Leaflet.
- عرض خريطة الأساس.
- عرض Assets كـ Markers.
- اختيار موقع عند إنشاء أو تعديل Asset.
- عرض تفاصيل Asset عند اختيار Marker.
- إرجاع مواقع الأصول بصيغة مناسبة للخريطة.

### Phase 7 — Dashboards

- Organization Dashboard.
- Platform Dashboard.
- إحصائيات عامة وإحصائيات لكل مؤسسة.
- Organizations List وOrganization Details.

### Phase 8 — Testing & Hardening

- Frontend Unit Tests باستخدام Vitest.
- Frontend Integration Tests باستخدام Vitest وReact Testing Library.
- Browser End-to-End Tests باستخدام Playwright.
- Backend Unit وIntegration Tests باستخدام NestJS Testing Utilities والـ Test Runner الافتراضي للمشروع.
- Backend HTTP E2E Tests باستخدام Supertest.
- اختبار Authentication وAuthorization.
- اختبار Tenant Isolation بين مؤسستين.
- اختبار Categories وAssets CRUD.
- اختبار حالات Category/Asset غير المسموح بها.
- اختبار Spatial Data وGeoJSON.
- مراجعة RTL وArabic UI وKeyboard Navigation وContrast.
- مراجعة Validation وError Handling.

---

## 13. معايير القبول الأساسية (MVP Acceptance Criteria)

يعتبر الـ MVP جاهزًا عندما تتحقق النقاط التالية:

1. تستطيع مؤسسة إنشاء حساب، وينشئ النظام Organization وOrganization Admin واحدًا لها.
2. لا يمكن للمؤسسة إنشاء Organization Admin ثانٍ في نطاق النسخة الحالية.
3. يستطيع Organization Admin تسجيل الدخول وإدارة Categories الخاصة بمؤسسته.
4. يستطيع Organization Admin إنشاء Asset وربطه بـ Category تابعة لنفس المؤسسة.
5. يستطيع Organization Admin تعديل وحذف وعرض أصول مؤسسته فقط.
6. يتم حفظ موقع كل Asset وعرضه على الخريطة.
7. لا تستطيع مؤسسة الوصول إلى بيانات مؤسسة أخرى بتغيير IDs في الطلبات.
8. يستطيع Platform Admin مشاهدة إحصائيات المنصة وجميع المؤسسات.
9. يستطيع Platform Admin فتح تفاصيل مؤسسة ومشاهدة Categories وAssets والـ Admin الخاص بها.
10. لا توجد Viewer Accounts أو صلاحيات إضافية ضمن النسخة الأولى.
11. يتم فرض Validation وAuthentication وAuthorization من الـ Backend.
12. تعمل تطبيقات Frontend وBackend داخل Monorepo واحد باستخدام TypeScript.
13. الواجهة عربية بالكامل وRTL من Root Document وحتى Components والـ Notifications والـ Forms.
14. يتم استخدام Mantine v9 مع Tailwind CSS v4 من خلال `tailwind-preset-mantine`.
15. يتم استخدام `leaflet` و`react-leaflet` لعرض الخريطة داخل React.
16. توجد Unit وIntegration وE2E Tests للـ Frontend والـ Backend بالأدوات المحددة في الوثيقة.
17. تستخدم واجهات التطبيق Meridian Design System Tokens، ويتم فحص التباين والحالات التفاعلية الأساسية وفق WCAG AA.

---

## 14. قرارات مثبتة وقرارات مؤجلة

### قرارات مثبتة

- المشروع Multi-Tenant.
- كل مؤسسة لها Organization Admin واحد فقط.
- يوجد Platform Admin منفصل عن المؤسسات.
- لا يوجد Viewer User في النسخة الحالية.
- المؤسسة تدير Categories وAssets التابعة لها.
- كل Asset يتبع Category واحدة.
- كل Asset له موقع جغرافي Point.
- Frontend: React + Vite + TypeScript.
- Backend: NestJS 12.x + TypeScript.
- Monorepo: Turborepo + npm Workspaces (npm Package Manager؛ لا نستخدم pnpm).
- Docker: استخدام Docker وDocker Compose ضمن البنية التقنية، مع PostgreSQL + PostGIS كخدمات معتمدة على Containers.
- Database: PostgreSQL + PostGIS.
- ORM: TypeORM.
- Frontend UI: Mantine v9 + Tailwind CSS v4.
- Tailwind/Mantine Integration: `tailwind-preset-mantine` v4 المتوافق مع Tailwind v4 وMantine v9.
- Forms: `@mantine/form` v9.
- Notifications: `@mantine/notifications` v9.
- Server State: TanStack Query.
- Client Global State: Zustand.
- Maps: `leaflet` + `react-leaflet`.
- Frontend Unit/Integration Tests: Vitest + React Testing Library.
- Browser End-to-End Tests: Playwright.
- Backend Testing: NestJS 12 default test setup + `@nestjs/testing`، مع Supertest لاختبارات HTTP.
- Authentication: JWT Access Token في Authorization Bearer Header.
- Backend Validation: class-transformer + class-validator + Global ValidationPipe.
- Application Language: Arabic only in MVP.
- Application Direction: RTL globally.
- Design System: Meridian، بألوان ثابتة وToken prefix `--geo-`.
- TypeScript في Frontend وBackend.

### قرارات مؤجلة للتنفيذ أو النقاش

- هل يستطيع Platform Admin تعطيل مؤسسة أو تعديل بياناتها؟
- هل يستطيع Platform Admin حذف مؤسسة؟ وما سياسة التعامل مع أصولها؟
- هل يمكن للمؤسسة تعديل بياناتها الأساسية بعد التسجيل؟
- هل يتم حذف Assets وCategories حذفًا نهائيًا أم Soft Delete؟
- ما حقول المؤسسة الإضافية المطلوبة (العنوان، رقم الهاتف، الشعار، وغيرها)؟
- ما Tile Provider الذي سيستخدم في الإنتاج؟
- ما سياسة تخزين Access Token في المتصفح؟ يجب حسمها قبل تنفيذ Authentication في Frontend.
- هل يحتاج المشروع إلى Audit Log لتسجيل عمليات التعديل والحذف؟ غير مطلوب في الـ MVP الحالي.

---

## 15. مراجع تقنية

- [NestJS Documentation](https://docs.nestjs.com/)
- [NestJS Version Compatibility](https://docs.nestjs.com/faq/versions)
- [NestJS Releases](https://github.com/nestjs/nest/releases)
- [NestJS Core on npm](https://www.npmjs.com/package/@nestjs/core)
- [Turborepo Documentation](https://turborepo.dev/docs)
- [Turborepo — Add to an Existing Repository](https://turborepo.dev/docs/getting-started/add-to-existing-repository)
- [npm Workspaces Documentation](https://docs.npmjs.com/cli/v12/using-npm/workspaces)
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [PostGIS Docker Image](https://github.com/postgis/docker-postgis)
- [Vite Documentation](https://vite.dev/guide/)
- [Mantine v9 Documentation](https://mantine.dev/getting-started/)
- [Mantine RTL Documentation](https://mantine.dev/styles/rtl/)
- [Mantine Form Documentation](https://mantine.dev/form/package/)
- [Mantine Notifications Documentation](https://mantine.dev/x/notifications/)
- [tailwind-preset-mantine Repository](https://github.com/songkeys/tailwind-preset-mantine)
- [Tailwind CSS v4 with Vite](https://tailwindcss.com/docs/installation/using-vite)
- [Tailwind CSS Theme Variables](https://tailwindcss.com/docs/theme)
- [Vitest Documentation](https://vitest.dev/guide/)
- [React Testing Library Documentation](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright Documentation](https://playwright.dev/docs/intro)
- [NestJS Testing Documentation](https://docs.nestjs.com/fundamentals/testing)
- [NestJS Version Compatibility](https://docs.nestjs.com/faq/versions)
- [TanStack Query Documentation](https://tanstack.com/query/latest/docs/framework/react/overview)
- [Zustand Documentation](https://zustand.docs.pmnd.rs/)
- [NestJS Database / TypeORM](https://docs.nestjs.com/techniques/database)
- [TypeORM Documentation](https://typeorm.io/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [PostGIS Documentation](https://postgis.net/documentation/)
- [Leaflet Documentation](https://leafletjs.com/reference.html)
- [React Leaflet Introduction](https://react-leaflet.js.org/docs/start-introduction/)
- [React Leaflet Installation](https://react-leaflet.js.org/docs/start-installation/)

---

**نهاية الوثيقة — GeoAssets MVP Specification v1.3**
