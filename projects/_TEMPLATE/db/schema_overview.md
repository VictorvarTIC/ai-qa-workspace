# <Project> — database overview

The tables QA checks, and what the columns mean. Read-only. Profile: `<DB_PROFILE>` in `.env`.

## <table_name>

| Column | Meaning | Notes |
|---|---|---|
| id | | |
| status | | enum values and what each means |
| created_at | | timezone: UTC or local? |

- One row per <what>; related to <table> by <key>.
- Watch for: <timezone offsets, soft-delete flags, denormalized columns that can drift>.
