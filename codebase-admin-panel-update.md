# Analisis Codebase & Diagram — AniDraw Admin Panel

> **Codebase**: Next.js 16 Admin Panel (React 19, TypeScript, Axios, Zod, Recharts)
> **Arsitektur**: Layered frontend — Pages → Hooks → Services → API Client → Backend REST API

---

## Catatan Ketidaksesuaian / Inkonsistensi

> [!WARNING]
> 1. **Snake-case vs camelCase mapping di `gameSessionService.getSessions()`**: Backend mengembalikan `camelCase` (misal `userId`, `confidenceScore`) namun service secara eksplisit memetakan ke `snake_case` (`user_id`, `confidence_score`). Sementara interface `GameSession` di [entities.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/types/entities.ts) menggunakan `camelCase`. Mapping ini bertentangan dengan definisi type-nya sendiri.
> 2. **`userService.getUserInventory` dan `getUserPurchases`**: Terdapat komentar TODO yang menyebutkan endpoint mungkin belum ada di backend API.
> 3. **Validators vs Entity types**: `animalSchema` di [validators.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/lib/validators.ts) menggunakan `snake_case` field (`thumbnail_url`, `hint_image_url`, `is_active`), sedangkan interface `Animal` di [entities.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/types/entities.ts) menggunakan `camelCase` (`thumbnailUrl`, `hintImageUrl`, `isActive`). Hal yang sama berlaku untuk `modelSchema`.
> 4. **Difficulty enum**: Interface `Animal` mendefinisikan `difficulty: 'easy' | 'medium' | 'hard'` (lowercase), sedangkan `DIFFICULTY_OPTIONS` di [constants.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/lib/constants.ts) dan `animalSchema` menggunakan `'Easy' | 'Medium' | 'Hard'` (capitalized).

---

## Bagian yang Tidak Tercakup Secara Detail

> [!NOTE]
> - **16 file UI components** (`src/components/ui/`) merupakan komponen shadcn/ui standar (Button, Card, Dialog, Table, dsb.). Ini tidak dijabarkan secara detail di class diagram karena bersifat library/boilerplate, bukan business logic.
> - **Detail halaman**: `statistics/page.tsx` (11.583 byte) dan `leaderboard/page.tsx` (19.918 byte) memiliki logic internal yang sangat besar. Direpresentasikan sebagai page-level class tanpa memetakan setiap variabel state internal.
> - **3 chart components tambahan** (`animal-popularity-chart`, `focus-score-chart`, `model-accuracy-chart`) memiliki pola yang identik dengan `SessionsChart` — hanya ditampilkan secara ringkas di class diagram.

---

## 1. Class Diagram

**Sumber**: Seluruh file di `src/types/`, `src/services/`, `src/lib/`, `src/hooks/`, `src/providers/`, `src/components/layout/`, `src/components/common/`, `src/components/forms/`, `src/components/tables/`, `src/components/dialogs/`, `src/components/charts/`, `src/components/dashboard/`, dan `src/app/`.

**Asumsi**: Service objects (`authService`, `userService`, dsb.) dimodelkan sebagai class statis karena secara fungsional mereka adalah singleton module dengan method-method async. Interface TypeScript dimodelkan sebagai `<<interface>>`. Custom hooks dimodelkan sebagai class utilitas. `ApiError` telah dihapus dari diagram karena hanya didefinisikan di `types/api.ts` namun tidak pernah di-import atau digunakan di file manapun — merupakan dead code. Untuk memastikan tidak ada class orphan, setiap class yang muncul memiliki minimal satu relasi yang terlacak di codebase.

```mermaid
classDiagram
    direction TB

    %% ===== TYPES / INTERFACES (entities.ts, api.ts) =====
    class User {
        <<interface>>
        +string id
        +string username
        +string email
        +string displayName
        +string|null avatarUrl
        +number totalPoint
        +string createdAt
        +string updatedAt
    }

    class Animal {
        <<interface>>
        +string id
        +string name
        +string description
        +string|null thumbnailUrl
        +string|null hintImageUrl
        +string|null traceImageUrl
        +string difficulty
        +string funFact
        +string[] drawingTips
        +boolean isActive
        +string createdAt
    }

    class MLModel {
        <<interface>>
        +string id
        +string name
        +string version
        +string fileUrl
        +string labelsUrl
        +string inputSize
        +string framework
        +number accuracy
        +boolean isActive
        +string createdAt
    }

    class AnimalModel {
        <<interface>>
        +string id
        +string animalId
        +string modelId
        +Animal animal
        +MLModel model
        +string createdAt
    }

    class GameSession {
        <<interface>>
        +string id
        +string userId
        +string animalId
        +string modelId
        +string predictionLabel
        +number confidenceScore
        +number gameScore
        +number focusScore
        +number drawingDuration
        +string startedAt
        +string finishedAt
        +User user
        +Animal animal
        +MLModel model
    }

    class ShopItem {
        <<interface>>
        +string id
        +string name
        +string description
        +string|null imageUrl
        +number price
        +string category
        +string rarity
        +boolean isActive
        +string createdAt
        +string updatedAt
    }

    class UserInventory {
        <<interface>>
        +string id
        +string userId
        +string itemId
        +number quantity
        +string acquiredAt
        +ShopItem shopItem
    }

    class PurchaseHistory {
        <<interface>>
        +string id
        +string userId
        +string itemId
        +number price
        +string purchasedAt
        +ShopItem shopItem
    }

    class UserStatistic {
        <<interface>>
        +string userId
        +number totalGames
        +number totalScore
        +number highestScore
        +number averageFocus
        +number totalDrawingTime
        +string updatedAt
    }

    class LeaderboardEntry {
        <<interface>>
        +number rank
        +string userId
        +string username
        +string|null displayName
        +string|null avatarUrl
        +number totalScore
        +number totalGames
        +number highestScore
        +number averageFocus
    }

    class LeaderboardSnapshot {
        <<interface>>
        +string id
        +LeaderboardPeriod period
        +string periodLabel
        +LeaderboardEntry[] rankings
        +string generatedAt
    }

    class LeaderboardStats {
        <<interface>>
        +number totalRankedUsers
        +number highestPoints
        +number averagePoints
        +number mostGamesPlayed
        +object topPlayer
    }

    class GenerateSnapshotPayload {
        <<interface>>
        +LeaderboardPeriod period
        +string periodLabel
        +number limit
    }

    class PaginatedResponse~T~ {
        <<interface>>
        +T[] data
        +object meta
    }

    class ApiSuccessResponse~T~ {
        <<interface>>
        +T data
        +string message
    }

    %% ===== ENTITY RELATIONSHIPS =====
    AnimalModel "1" --> "1" Animal : animal
    AnimalModel "1" --> "1" MLModel : model
    GameSession "1" --> "1" User : user
    GameSession "1" --> "1" Animal : animal
    GameSession "1" --> "1" MLModel : model
    UserInventory "1" --> "1" ShopItem : shopItem
    PurchaseHistory "1" --> "1" ShopItem : shopItem
    LeaderboardSnapshot "1" --> "*" LeaderboardEntry : rankings
    User "1" --> "*" UserInventory : owns
    User "1" --> "*" PurchaseHistory : purchases
    User "1" --> "0..1" UserStatistic : statistics
    User "1" --> "*" GameSession : plays
    LeaderboardEntry --> User : references userId

    %% ===== LIB LAYER =====
    class api_axios_instance {
        <<module>>
        +AxiosInstance api
        -processQueue(error, token)
        +requestInterceptor(config)
        +responseInterceptor(response, error)
    }

    class auth_lib {
        <<module>>
        +string TOKEN_KEY
        +string REFRESH_TOKEN_KEY
        +setToken(token, refreshToken) void
        +getToken() string|null
        +getRefreshToken() string|null
        +removeToken() void
    }

    class validators {
        <<module>>
        +ZodObject animalSchema
        +ZodObject modelSchema
        +ZodObject shopItemFormSchema
        +ZodEnum shopItemCategoryEnum
        +ZodEnum shopItemRarityEnum
    }

    class utils {
        <<module>>
        +cn(...inputs) string
        +formatDate(dateString, dateFormat) string
        +formatDuration(seconds) string
        +truncateText(text, length) string
    }

    class constants {
        <<module>>
        +number DEFAULT_PAGE_SIZE
        +Array DIFFICULTY_OPTIONS
        +Array CATEGORY_OPTIONS
        +Array RARITY_OPTIONS
    }

    api_axios_instance --> auth_lib : uses getToken/setToken/removeToken

    %% ===== SERVICES =====
    class authService {
        <<service>>
        +login(credentials) Promise
        +getMe() Promise~User~
        +logout() Promise
    }

    class userService {
        <<service>>
        +getUsers(params) Promise~PaginatedResponse~User~~
        +getUserById(id) Promise~User~
        +updateUser(id, payload) Promise~User~
        +deleteUser(id) Promise~void~
        +getUserInventory(id, params) Promise~any[]~
        +getUserPurchases(id, params) Promise~any[]~
    }

    class animalService {
        <<service>>
        +getAnimals(params) Promise~PaginatedResponse~Animal~~
        +getAnimalById(id) Promise~Animal~
        +createAnimal(payload) Promise~Animal~
        +updateAnimal(id, payload) Promise~Animal~
        +deleteAnimal(id) Promise~void~
    }

    class modelService {
        <<service>>
        +getModels(params) Promise~PaginatedResponse~MLModel~~
        +getModelById(id) Promise~MLModel~
        +createModel(payload) Promise~MLModel~
        +updateModel(id, payload) Promise~MLModel~
        +deleteModel(id) Promise~void~
        +activateModel(id) Promise~MLModel~
        +getModelHistory(id) Promise~MLModel[]~
        +rollbackModel(id) Promise~MLModel~
        +syncAnimals(id, animalIds) Promise~void~
    }

    class gameSessionService {
        <<service>>
        +getSessions(params) Promise~PaginatedResponse~GameSession~~
        +getSessionById(id) Promise~GameSession~
        +exportCSV(params) Promise~Blob~
    }

    class shopService {
        <<service>>
        +getItems(params) Promise~PaginatedResponse~ShopItem~~
        +getItemById(id) Promise~ShopItem~
        +createItem(payload) Promise~ShopItem~
        +updateItem(id, payload) Promise~ShopItem~
        +deleteItem(id) Promise~void~
    }

    class leaderboardService {
        <<service>>
        +getLive(params) Promise~LeaderboardEntry[]~
        +getSnapshot(params) Promise~LeaderboardSnapshot~
        +generateSnapshot(payload) Promise~LeaderboardSnapshot~
        +computeStats(entries) LeaderboardStats|null
    }

    class statisticsService {
        <<service>>
        +getOverview() Promise
        +getCharts(params) Promise
        +getDetailed(params) Promise
    }

    class analyticsService {
        <<service>>
        +getOverview() Promise
        +getAnimalsAnalytics() Promise
        +getFocusDistribution() Promise
        +getUserAnalytics(userId) Promise
    }

    %% Service → API client dependency
    authService --> api_axios_instance : uses api
    userService --> api_axios_instance : uses api
    animalService --> api_axios_instance : uses api
    modelService --> api_axios_instance : uses api
    gameSessionService --> api_axios_instance : uses api
    shopService --> api_axios_instance : uses api
    leaderboardService --> api_axios_instance : uses api
    statisticsService --> api_axios_instance : uses api
    analyticsService --> api_axios_instance : uses api

    %% Service → Type dependencies (return types & parameters)
    authService ..> ApiSuccessResponse~T~ : uses as response type
    userService ..> PaginatedResponse~T~ : returns
    animalService ..> PaginatedResponse~T~ : returns
    modelService ..> PaginatedResponse~T~ : returns
    gameSessionService ..> PaginatedResponse~T~ : returns
    shopService ..> PaginatedResponse~T~ : returns
    leaderboardService ..> GenerateSnapshotPayload : accepts as parameter
    leaderboardService ..> LeaderboardStats : returns from computeStats

    %% ===== HOOKS =====
    class useApi~T_P~ {
        <<hook>>
        +T|null data
        +boolean isLoading
        +any error
        +execute(...args) Promise~T~
        +setData(data) void
    }

    class useFilters~T~ {
        <<hook>>
        +T filters
        +T debouncedFilters
        +updateFilter(key, value) void
        +resetFilters() void
    }

    class usePagination {
        <<hook>>
        +number page
        +number limit
        +setPage(newPage) void
        +setLimit(newLimit) void
    }

    class useAutoRefresh {
        <<hook>>
        +callback() void
        +number|null intervalMs
    }

    %% ===== PROVIDERS =====
    class AuthProvider {
        <<provider>>
        -User|null user
        -boolean isAuthenticated
        -boolean isLoading
        +login(credentials) Promise
        +logout() Promise~void~
        +fetchUser() Promise~void~
    }

    class useAuth {
        <<hook>>
        +User|null user
        +boolean isAuthenticated
        +boolean isLoading
        +login(credentials) Promise
        +logout() Promise~void~
        +fetchUser() Promise~void~
    }

    AuthProvider --> authService : uses login/getMe/logout
    AuthProvider --> auth_lib : uses setToken/removeToken/getToken
    useAuth --> AuthProvider : consumes context

    %% ===== LAYOUT COMPONENTS =====
    class RootLayout {
        <<layout>>
    }

    class MainLayout {
        <<component>>
        -boolean mobileOpen
        -boolean collapsed
    }

    class Sidebar {
        <<component>>
        +boolean mobileOpen
        +setMobileOpen(o) void
        -boolean collapsed
        -toggleCollapsed() void
    }

    class Header {
        <<component>>
        +setMobileOpen(o) void
        -generateBreadcrumbs() string
    }

    RootLayout --> ThemeProvider : wraps children
    RootLayout --> AuthProvider : wraps children
    MainLayout --> Sidebar : renders
    MainLayout --> Header : renders

    %% ===== COMMON COMPONENTS =====
    class StatCard {
        <<component>>
        +string title
        +string|number value
        +LucideIcon icon
        +object trend
        +boolean isLoading
    }

    class Pagination_Component {
        <<component>>
        +number page
        +number limit
        +number total
        +onPageChange(page) void
    }

    class UserMenu {
        <<component>>
        -handleLogout() void
    }

    class ThemeToggle {
        <<component>>
    }

    class ThemeProvider {
        <<component>>
    }

    UserMenu --> useAuth : uses user/logout
    Header --> UserMenu : renders
    Header --> ThemeToggle : renders
    ThemeProvider ..> ThemeToggle : provides theme context

    %% ===== FORM COMPONENTS =====
    class AnimalForm {
        <<component>>
    }

    class ModelForm {
        <<component>>
    }

    class ShopItemForm {
        <<component>>
    }

    AnimalForm ..> validators : uses animalSchema
    AnimalForm ..> animalService : uses create/update
    ModelForm ..> validators : uses modelSchema
    ModelForm ..> modelService : uses create/update
    ShopItemForm ..> validators : uses shopItemFormSchema
    ShopItemForm ..> shopService : uses create/update

    %% ===== TABLE COMPONENTS =====
    class AnimalsTable {
        <<component>>
        +Animal[] animals
        +boolean isLoading
        +onDelete(id) void
    }

    class UsersTable {
        <<component>>
        +User[] users
        +boolean isLoading
        +onDelete(id) void
    }

    class ModelsTable {
        <<component>>
        +MLModel[] models
        +boolean isLoading
        +onDelete(id) void
        +onActivate(id) void
    }

    class SessionsTable {
        <<component>>
        +GameSession[] sessions
        +boolean isLoading
        +onViewDetail(id) void
    }

    class ShopItemsTable {
        <<component>>
        +ShopItem[] items
        +boolean isLoading
        +onDelete(id) void
    }

    class LeaderboardTable {
        <<component>>
        +LeaderboardEntry[] entries
        +boolean isLoading
    }

    AnimalsTable ..> utils : uses formatDate/truncateText
    UsersTable ..> utils : uses formatDate
    SessionsTable ..> utils : uses formatDate

    %% ===== DIALOG COMPONENTS =====
    class DeleteConfirmDialog {
        <<component>>
        +boolean open
        +onOpenChange(open) void
        +onConfirm() void
        +string title
        +string description
        +boolean isLoading
    }

    class SessionDetailModal {
        <<component>>
        +string sessionId
        +onClose() void
    }

    SessionDetailModal --> gameSessionService : uses getSessionById

    %% ===== CHART COMPONENTS =====
    class SessionsChart {
        <<component>>
    }

    class AnimalPopularityChart {
        <<component>>
    }

    class FocusScoreChart {
        <<component>>
    }

    class ModelAccuracyChart {
        <<component>>
    }

    SessionsChart --> statisticsService : uses getCharts
    AnimalPopularityChart --> statisticsService : uses getCharts
    FocusScoreChart --> analyticsService : uses getFocusDistribution
    ModelAccuracyChart --> analyticsService : uses getAnimalsAnalytics

    %% ===== DASHBOARD COMPONENTS =====
    class TopUsersList {
        <<component>>
    }

    class RecentSessionsList {
        <<component>>
    }

    TopUsersList --> leaderboardService : uses getLive
    RecentSessionsList --> gameSessionService : uses getSessions

    %% ===== PAGES =====
    class LoginPage {
        <<page>>
    }

    class DashboardPage {
        <<page>>
    }

    class UsersPage {
        <<page>>
    }

    class AnimalsPage {
        <<page>>
    }

    class ModelsPage {
        <<page>>
    }

    class GameSessionsPage {
        <<page>>
    }

    class ShopPage {
        <<page>>
    }

    class LeaderboardPage {
        <<page>>
    }

    class StatisticsPage {
        <<page>>
    }

    %% LoginPage relationships
    LoginPage --> useAuth : uses login

    %% DashboardPage relationships
    DashboardPage --> statisticsService : uses getOverview
    DashboardPage --> StatCard : renders
    DashboardPage --> SessionsChart : renders
    DashboardPage --> AnimalPopularityChart : renders
    DashboardPage --> TopUsersList : renders
    DashboardPage --> RecentSessionsList : renders

    %% UsersPage relationships
    UsersPage --> userService : uses getUsers/deleteUser
    UsersPage --> useApi~T_P~ : uses
    UsersPage --> usePagination : uses
    UsersPage --> useFilters~T~ : uses
    UsersPage --> UsersTable : renders
    UsersPage --> Pagination_Component : renders
    UsersPage --> DeleteConfirmDialog : renders

    %% AnimalsPage relationships
    AnimalsPage --> animalService : uses getAnimals/deleteAnimal
    AnimalsPage --> useApi~T_P~ : uses
    AnimalsPage --> usePagination : uses
    AnimalsPage --> useFilters~T~ : uses
    AnimalsPage --> AnimalsTable : renders
    AnimalsPage --> Pagination_Component : renders
    AnimalsPage --> DeleteConfirmDialog : renders

    %% ModelsPage relationships
    ModelsPage --> modelService : uses getModels/deleteModel/activateModel
    ModelsPage --> useApi~T_P~ : uses
    ModelsPage --> usePagination : uses
    ModelsPage --> useFilters~T~ : uses
    ModelsPage --> ModelsTable : renders
    ModelsPage --> Pagination_Component : renders
    ModelsPage --> DeleteConfirmDialog : renders

    %% GameSessionsPage relationships
    GameSessionsPage --> gameSessionService : uses getSessions/exportCSV
    GameSessionsPage --> useApi~T_P~ : uses
    GameSessionsPage --> usePagination : uses
    GameSessionsPage --> useFilters~T~ : uses
    GameSessionsPage --> SessionsTable : renders
    GameSessionsPage --> SessionDetailModal : renders
    GameSessionsPage --> Pagination_Component : renders
    GameSessionsPage --> ModelAccuracyChart : renders
    GameSessionsPage --> FocusScoreChart : renders

    %% ShopPage relationships
    ShopPage --> shopService : uses getItems/deleteItem
    ShopPage --> useApi~T_P~ : uses
    ShopPage --> usePagination : uses
    ShopPage --> useFilters~T~ : uses
    ShopPage --> ShopItemsTable : renders
    ShopPage --> Pagination_Component : renders
    ShopPage --> DeleteConfirmDialog : renders
    ShopPage ..> constants : uses CATEGORY_OPTIONS/RARITY_OPTIONS

    %% LeaderboardPage relationships
    LeaderboardPage --> leaderboardService : uses getLive/getSnapshot/generateSnapshot/computeStats
    LeaderboardPage --> useApi~T_P~ : uses
    LeaderboardPage --> useAutoRefresh : uses
    LeaderboardPage --> LeaderboardTable : renders

    %% StatisticsPage relationships
    StatisticsPage --> analyticsService : uses getOverview/getAnimalsAnalytics/getFocusDistribution
    StatisticsPage --> useApi~T_P~ : uses
```

> [!NOTE]
> **`ApiError` dihapus dari diagram**: Interface ini hanya didefinisikan di [api.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/types/api.ts) namun tidak pernah di-import atau digunakan di file manapun dalam codebase — merupakan **dead code**. Menampilkan class tanpa relasi (orphan/isolated class) dianggap *bad practice* dalam UML class diagram karena menandakan diagram yang belum lengkap atau class yang tidak relevan.

---

## 2. Flowchart — Alur Proses Utama: Manajemen CRUD Hewan (Animals)

**Sumber**: [animals/page.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/app/(admin)/animals/page.tsx), [animal.service.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/services/animal.service.ts), [use-api.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/hooks/use-api.ts), [animals-table.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/components/tables/animals-table.tsx), [delete-confirm.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/components/dialogs/delete-confirm.tsx).

**Asumsi**: Ini memetakan alur lengkap yang dialami admin ketika mengakses halaman daftar hewan, termasuk pencarian, pagination, dan penghapusan. Alur create/edit diasumsikan mengikuti pola navigasi ke `/animals/new` dan `/animals/[id]`.

```mermaid
flowchart TD
    A([Admin membuka /animals]) --> B[AnimalsPage mount]
    B --> C[usePagination: page=1, limit=10]
    B --> D[useFilters: search='']
    B --> E[useApi wraps animalService.getAnimals]

    C --> F[useEffect trigger fetch]
    D --> F
    E --> F

    F --> G[/animalService.getAnimals\nparams: page, limit, search/]
    G --> H{API Response OK?}

    H -- Yes --> I[setData: PaginatedResponse Animal]
    I --> J[Render AnimalsTable + Pagination]

    H -- No --> K[toast.error message]
    K --> J

    J --> L{Admin Action?}

    L -- Cari Hewan --> M[/Input search keyword/]
    M --> N[updateFilter search, value]
    N --> O[Debounce 300ms]
    O --> F

    L -- Ganti Halaman --> P[Pagination.onPageChange]
    P --> F

    L -- Tambah Hewan --> Q[router.push /animals/new]
    Q --> R([Halaman AnimalForm])

    L -- Edit Hewan --> S[router.push /animals/id]
    S --> T([Halaman Edit AnimalForm])

    L -- Hapus Hewan --> U[setDeleteId: id]
    U --> V[DeleteConfirmDialog open=true]
    V --> W{Admin Konfirmasi?}

    W -- Batal --> X[setDeleteId null]
    X --> J

    W -- Konfirmasi Hapus --> Y[animalService.deleteAnimal id]
    Y --> Z{Delete OK?}

    Z -- Yes --> AA[toast.success\nsetDeleteId null]
    AA --> F

    Z -- No --> AB[toast.error message]
    AB --> J
```

---

## 3. Sequence Diagram — Skenario: Login Admin → Dashboard

**Sumber**: [login/page.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/app/(auth)/login/page.tsx), [auth-provider.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/providers/auth-provider.tsx), [auth.service.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/services/auth.service.ts), [lib/auth.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/lib/auth.ts), [lib/api.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/lib/api.ts), [dashboard/page.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/app/(admin)/dashboard/page.tsx), [statistics.service.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/services/statistics.service.ts).

**Asumsi**: Backend REST API mengembalikan `{ data: { accessToken, refreshToken } }` pada login sukses. Flow diawali dari user mengisi form login, melewati AuthProvider, sampai render dashboard.

```mermaid
sequenceDiagram
    actor Admin
    participant LP as LoginPage
    participant AP as AuthProvider
    participant AS as authService
    participant AL as auth_lib
    participant AX as api_axios_instance
    participant BE as Backend API
    participant DP as DashboardPage
    participant SS as statisticsService

    Admin->>LP: Mengisi email & password, klik Masuk
    LP->>LP: zodResolver validasi form
    alt Validasi gagal
        LP-->>Admin: Tampilkan pesan error validasi
    end

    LP->>AP: login({ email, password })
    AP->>AS: authService.login(credentials)
    AS->>AX: api.post('/auth/login', credentials)
    AX->>AX: Request interceptor: attach token (jika ada)
    AX->>BE: POST /api/auth/login
    BE-->>AX: { data: { accessToken, refreshToken } }
    AX-->>AS: response.data
    AS-->>AP: data

    AP->>AP: Extract accessToken & refreshToken
    AP->>AL: setToken(accessToken, refreshToken)
    AL->>AL: localStorage.setItem + set cookies

    AP->>AS: authService.getMe()
    AS->>AX: api.get('/auth/me')
    AX->>AX: Request interceptor: attach Bearer token
    AX->>BE: GET /api/auth/me
    BE-->>AX: { data: User }
    AX-->>AS: response.data
    AS-->>AP: User object

    AP->>AP: setUser(userData), setIsAuthenticated(true)
    AP-->>LP: return data (login success)

    LP->>LP: window.location.href = '/dashboard'
    Admin->>DP: Navigate ke /dashboard

    Note over DP: DashboardPage mount

    DP->>SS: statisticsService.getOverview()
    SS->>AX: api.get('/statistics/overview')
    AX->>BE: GET /api/statistics/overview
    BE-->>AX: { data: OverviewData }
    AX-->>SS: response.data
    SS-->>DP: OverviewData

    DP->>DP: setData(response), render StatCards
    DP-->>Admin: Dashboard dengan statistik overview
```

---

## 4. Activity Diagram — Proses Bisnis: Token Refresh & Route Protection

**Sumber**: [lib/api.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/lib/api.ts) (response interceptor), [lib/auth.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/lib/auth.ts), [proxy.ts](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/proxy.ts), [auth-provider.tsx](file:///mnt/D/Perkuliahan/Semester%206/capstone-project/application/admin-panel/src/providers/auth-provider.tsx).

**Asumsi**: Diagram ini menggambarkan activity lintas komponen ketika sebuah API call mendapat response 401 (token expired), termasuk mekanisme token refresh queue untuk concurrent requests, serta middleware route protection di level Next.js. Swimlane direpresentasikan via subgraph per layer.

```mermaid
flowchart TD
    subgraph Client_Layer["🖥️ Client Layer (Browser)"]
        A([Komponen memanggil service method]) --> B[Service memanggil api.get/post/put/delete]
    end

    subgraph Interceptor_Layer["🔐 Axios Interceptor Layer (lib/api.ts)"]
        B --> C[Request Interceptor]
        C --> D{Token tersedia di localStorage?}
        D -- Yes --> E[Set header: Authorization Bearer token]
        D -- No --> F[Kirim tanpa Authorization]
        E --> G[Kirim request ke Backend]
        F --> G

        G --> H[Response Interceptor menerima response]
        H --> I{Status === 401?}

        I -- No --> J{Status OK 2xx?}
        J -- Yes --> K([Return response.data ke service])
        J -- No --> L([Reject error ke useApi/caller])

        I -- Yes --> M{originalRequest._retry?}
        M -- Yes --> L

        M -- No --> N{isRefreshing === true?}
        N -- Yes --> O[Push ke failedQueue, return Promise]

        N -- No --> P[Set _retry=true, isRefreshing=true]
        P --> Q{refreshToken tersedia?}

        Q -- No --> R[removeToken dari storage]
        R --> S[Redirect ke /login]
        S --> T([Reject error])

        Q -- Yes --> U[POST /auth/refresh dengan refreshToken]
        U --> V{Refresh berhasil?}

        V -- Yes --> W[setToken newAccessToken, refreshToken]
        W --> X[Set Authorization header baru]
        X --> Y[processQueue null, newAccessToken]
        Y --> Z[Retry originalRequest dengan token baru]
        Z --> K

        V -- No --> AA[processQueue refreshError, null]
        AA --> R
    end

    subgraph Queue_Resolution["📋 Queue Resolution"]
        O --> AB{Refresh selesai?}
        AB -- Success, token --> AC[Retry queued request dengan token baru]
        AC --> K
        AB -- Error --> AD([Reject queued request])
    end

    subgraph Middleware_Layer["🛡️ Middleware Layer (proxy.ts)"]
        ME([Incoming Request]) --> MF{Path dimulai /login?}
        MF -- Yes --> MG([NextResponse.next - Izinkan akses])
        MF -- No --> MH{Cookie auth_token ada?}
        MH -- Yes --> MG
        MH -- No --> MI([Redirect ke /login])
    end

    subgraph Provider_Layer["👤 AuthProvider Layer"]
        PA([App mount]) --> PB{getToken ada?}
        PB -- Yes --> PC[authService.getMe]
        PC --> PD{Response OK?}
        PD -- Yes --> PE[setUser, setIsAuthenticated true]
        PD -- No --> PF[setUser null, removeToken]
        PB -- No --> PG[setUser null, isAuthenticated false]
    end
```

---

## Ringkasan Arsitektur

| Layer | File/Folder | Tanggung Jawab |
|-------|-------------|----------------|
| **Types** | `src/types/entities.ts`, `api.ts` | Definisi interface untuk semua entity domain dan response API |
| **Lib** | `src/lib/api.ts`, `auth.ts`, `utils.ts`, `validators.ts`, `constants.ts` | Axios client dengan interceptor, token management, validasi Zod, utilitas |
| **Services** | `src/services/*.service.ts` (9 file) | Abstraksi API calls per domain (auth, user, animal, model, game-session, shop, leaderboard, statistics, analytics) |
| **Hooks** | `src/hooks/use-*.ts` (4 file) | Reusable React hooks (API wrapper, pagination, filters, auto-refresh) |
| **Providers** | `src/providers/auth-provider.tsx` | Global auth state management via React Context |
| **Components** | `src/components/` (8 subfolder) | UI components termasuk layout, forms, tables, dialogs, charts, dashboard widgets |
| **Pages** | `src/app/(admin)/*/page.tsx`, `src/app/(auth)/login/page.tsx` | 9 halaman admin + 1 halaman login |
| **Middleware** | `src/proxy.ts` | Route protection server-side |
