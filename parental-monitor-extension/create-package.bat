@echo off
echo Creating Family Safety Monitor Package...
echo =====================================

:: Create dist directory if it doesn't exist
if not exist "dist" mkdir dist

:: Clean previous packages
if exist "dist\Family-Safety-Monitor-v1.0.zip" del "dist\Family-Safety-Monitor-v1.0.zip"
if exist "dist\Family-Safety-Monitor-v1.0" rmdir /s /q "dist\Family-Safety-Monitor-v1.0"

:: Create package directory
mkdir "dist\Family-Safety-Monitor-v1.0"

:: Copy essential files only
copy "manifest.json" "dist\Family-Safety-Monitor-v1.0\"
copy "background.js" "dist\Family-Safety-Monitor-v1.0\"
copy "content.js" "dist\Family-Safety-Monitor-v1.0\"
copy "popup.html" "dist\Family-Safety-Monitor-v1.0\"
copy "popup.js" "dist\Family-Safety-Monitor-v1.0\"
copy "README.md" "dist\Family-Safety-Monitor-v1.0\"

:: Copy icons folder
xcopy "icons" "dist\Family-Safety-Monitor-v1.0\icons\" /E /I

:: Create zip file (requires PowerShell)
powershell -command "Compress-Archive -Path 'dist\Family-Safety-Monitor-v1.0\*' -DestinationPath 'dist\Family-Safety-Monitor-v1.0.zip' -Force"

echo.
echo ✅ Package created successfully!
echo 📁 Location: dist\Family-Safety-Monitor-v1.0.zip
echo 📦 Ready for distribution
echo.
pause