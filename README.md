# mongo-tests

Środowisko testowe MongoDB z dostępem przez tunel SSH (Docker Compose).

## Struktura

```
├── docker-compose.yml    # Definicja serwisów MongoDB i SSH
├── ssh/Dockerfile        # Obraz kontenera SSH (Alpine + OpenSSH)
└── init/01-init.js       # Skrypt inicjalizujący bazę danych
```

## Wymagania

- Docker + Docker Compose

## Uruchomienie

```bash
docker compose up -d
```

## Połączenie z bazą danych

### Bezpośrednio (bez proxy)

```bash
mongosh "mongodb://root:rootpass@127.0.0.1:27018/devdb?authSource=admin"
```

### Przez tunel SSH

#### 1. Otwórz tunel SSH (terminal 1)

```bash
ssh -L 27017:mongo:27017 tunnel@192.168.10.226 -p 2224
```

Hasło: `tunnel`

#### 2. Połącz się przez tunel (terminal 2)

```bash
mongosh "mongodb://testuser:testpass@127.0.0.1:27017/devdb?authSource=admin"
```

## Dane dostępowe

| Parametr       | Wartość      |
|----------------|-------------|
| Host MongoDB   | `mongo` (wewnątrz sieci Docker) |
| Port MongoDB   | `27017` (wewnętrzny) / `27018` (bezpośredni) |
| Baza danych    | `devdb`     |
| Root użytkownik| `root`      |
| Root hasło     | `rootpass`  |
| Użytkownik     | `testuser`  |
| Hasło          | `testpass`  |
| Auth source    | `admin`     |
| SSH user       | `tunnel`    |
| SSH hasło      | `tunnel`    |
| SSH port       | `2224`      |

## Inicjalizacja bazy

Przy pierwszym uruchomieniu automatycznie tworzona jest kolekcja `testowa` z przykładowymi dokumentami (skrypt `init/01-init.js`).
