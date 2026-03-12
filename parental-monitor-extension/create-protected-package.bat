@echo off
echo Creating Protected Family Safety Monitor Package...
echo ================================================

:: Create dist directory if it doesn't exist
if not exist "dist" mkdir dist

:: Clean previous packages
if exist "dist\Family-Safety-Monitor-PROTECTED-v1.0.zip" del "dist\Family-Safety-Monitor-PROTECTED-v1.0.zip"
if exist "dist\Family-Safety-Monitor-PROTECTED-v1.0" rmdir /s /q "dist\Family-Safety-Monitor-PROTECTED-v1.0"

:: Create package directory
mkdir "dist\Family-Safety-Monitor-PROTECTED-v1.0"

:: Copy and rename files to obfuscate
copy "manifest.json" "dist\Family-Safety-Monitor-PROTECTED-v1.0\manifest.json"
copy "background.js" "dist\Family-Safety-Monitor-PROTECTED-v1.0\bg.js"
copy "content.js" "dist\Family-Safety-Monitor-PROTECTED-v1.0\ct.js"
copy "popup.html" "dist\Family-Safety-Monitor-PROTECTED-v1.0\ui.html"
copy "popup.js" "dist\Family-Safety-Monitor-PROTECTED-v1.0\ui.js"

:: Copy icons with obfuscated names
xcopy "icons" "dist\Family-Safety-Monitor-PROTECTED-v1.0\assets\" /E /I

:: Update manifest.json for obfuscated files
powershell -command "(Get-Content 'dist\Family-Safety-Monitor-PROTECTED-v1.0\manifest.json') -replace 'background.js', 'bg.js' -replace 'content.js', 'ct.js' -replace 'popup.html', 'ui.html' -replace 'icons/', 'assets/' | Set-Content 'dist\Family-Safety-Monitor-PROTECTED-v1.0\manifest.json'"

:: Update popup.html script reference
powershell -command "(Get-Content 'dist\Family-Safety-Monitor-PROTECTED-v1.0\ui.html') -replace 'popup.js', 'ui.js' | Set-Content 'dist\Family-Safety-Monitor-PROTECTED-v1.0\ui.html'"

:: Create installation guide
echo # Family Safety Monitor - Installation Guide > "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo. >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo ## Installation Steps >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo 1. Open Chrome browser >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo 2. Go to chrome://extensions/ >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo 3. Enable "Developer mode" >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo 4. Click "Load unpacked" >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo 5. Select this folder >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo. >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo ## Usage >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo - Extension appears as "System Update Helper" >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo - Password: parent123 >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"
echo - Monitors all major search engines automatically >> "dist\Family-Safety-Monitor-PROTECTED-v1.0\INSTALL.md"

:: Create zip file
powershell -command "Compress-Archive -Path 'dist\Family-Safety-Monitor-PROTECTED-v1.0\*' -DestinationPath 'dist\Family-Safety-Monitor-PROTECTED-v1.0.zip' -Force"

echo.
echo ✅ Protected package created successfully!
echo 📁 Location: dist\Family-Safety-Monitor-PROTECTED-v1.0.zip
echo 🔒 Files obfuscated for IP protection
echo 📦 Ready for secure distribution
echo.
pause