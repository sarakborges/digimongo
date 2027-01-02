@echo off
setlocal
cd /d "%~dp0.."

where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao foi encontrado no PATH.
  echo Instale o Node.js e abra este arquivo novamente.
  pause
  exit /b 1
)

if not exist "node_modules\typescript" (
  echo [ERRO] Dependencias nao instaladas.
  echo Execute npm install na raiz do projeto antes de continuar.
  pause
  exit /b 1
)

echo.
echo Padronizacao de nomes e imports - Digimongo
echo.
echo [1] Simular alteracoes
echo [2] Aplicar alteracoes
echo [3] Sair
echo.
choice /c 123 /n /m "Escolha uma opcao: "

if errorlevel 3 exit /b 0
if errorlevel 2 goto apply
goto preview

:preview
echo.
node "scripts\StandardizeNames.mjs"
set "RESULT=%ERRORLEVEL%"
echo.
if not "%RESULT%"=="0" echo [ERRO] A simulacao encontrou um problema.
pause
exit /b %RESULT%

:apply
echo.
echo ATENCAO: os arquivos e imports serao renomeados/atualizados no working tree.
choice /c SN /n /m "Deseja continuar? [S/N] "
if errorlevel 2 exit /b 0
echo.
node "scripts\StandardizeNames.mjs" --write
set "RESULT=%ERRORLEVEL%"
echo.
if "%RESULT%"=="0" (
  echo [OK] Padronizacao concluida.
  echo Execute npm run build para validar o projeto.
) else (
  echo [ERRO] A padronizacao nao foi concluida.
)
pause
exit /b %RESULT%
