@echo off
echo Starting Angular Apps...

echo Starting Zone.js App (Default & OnPush CD)...
start "Zone.js App" cmd /k "cd angular-basic-app && npm start"

echo Starting Zoneless App...
start "Zoneless App" cmd /k "cd zoneless-demo && npm start"

echo Apps are starting...
echo.
echo URLs:
echo Default CD: http://localhost:4200/default
echo OnPush CD:  http://localhost:4200/onpush
echo Zoneless CD: http://localhost:4201/zoneless
echo.
echo Look for the "📊 Test Performance" button at the bottom of each page!
pause 