@echo off
setlocal
cd /d "%~dp0.."

where node >nul 2>nul
if errorlevel 1 (
  echo [ERRO] Node.js nao foi encontrado no PATH.
  pause
  exit /b 1
)

if not exist "node_modules\typescript" (
  echo [ERRO] Dependencias nao instaladas.
  echo Execute npm install na raiz do projeto.
  pause
  exit /b 1
)

echo.
echo Padronizacao de imports - Digimongo
echo.
echo Regra: @/ para outros diretorios e ./ para o mesmo diretorio.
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
node "scripts\StandardizeImports.mjs"
set "RESULT=%ERRORLEVEL%"
echo.
if not "%RESULT%"=="0" echo [ERRO] Existem imports locais nao resolvidos ou ambiguos.
pause
exit /b %RESULT%

:apply
echo.
echo ATENCAO: os imports do projeto serao atualizados no working tree.
choice /c SN /n /m "Deseja continuar? [S/N] "
if errorlevel 2 exit /b 0
echo.
node "scripts\StandardizeImports.mjs" --write
set "RESULT=%ERRORLEVEL%"
echo.
if "%RESULT%"=="0" (
  echo [OK] Imports padronizados.
  echo Execute npm run build para validar o projeto.
) else (
  echo [ERRO] Nenhuma alteracao aplicada. Verifique os imports nao resolvidos.
)
pause
exit /b %RESULT%
