@echo off
echo ========================================
echo JanaSena News App - Project Setup
echo ========================================
echo.

echo Creating backend directories...
mkdir backend\config 2>nul
mkdir backend\controllers 2>nul
mkdir backend\middleware 2>nul
mkdir backend\models 2>nul
mkdir backend\routes 2>nul
mkdir backend\utils 2>nul
mkdir backend\uploads 2>nul

echo Creating frontend directories...
mkdir frontend\src\screens 2>nul
mkdir frontend\src\components 2>nul
mkdir frontend\src\navigation 2>nul
mkdir frontend\src\services 2>nul
mkdir frontend\src\utils 2>nul
mkdir frontend\src\constants 2>nul
mkdir frontend\src\assets\images 2>nul
mkdir frontend\assets 2>nul

echo.
echo ========================================
echo Project structure created successfully!
echo ========================================
echo.
echo Next steps:
echo 1. All files will be created by Cascade
echo 2. cd backend and run: npm install
echo 3. cd frontend and run: npm install
echo 4. Configure .env files
echo 5. Start backend: npm run dev
echo 6. Start frontend: npx expo start
echo.
pause
