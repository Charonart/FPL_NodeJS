@echo off
REM =========================
REM CONFIG
REM =========================
set CONTAINER_NAME=para_postgres_db
set DB_NAME=sieuthivina
set DB_USER=root
set OUT=%cd%\db_backups

if not exist "%OUT%" mkdir "%OUT%"

echo Export schema...
docker exec -i %CONTAINER_NAME% pg_dump ^
  -U %DB_USER% ^
  -d %DB_NAME% ^
  --schema-only ^
  > "%OUT%\schema.sql"

echo Export data...
docker exec -i %CONTAINER_NAME% pg_dump ^
  -U %DB_USER% ^
  -d %DB_NAME% ^
  --data-only ^
  --inserts ^
  > "%OUT%\data.sql"

echo ✅ DONE