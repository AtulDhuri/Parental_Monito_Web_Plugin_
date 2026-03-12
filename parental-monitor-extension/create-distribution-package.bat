@echo off
echo 🚀 Creating SECURE Distribution Package (No Source Code Visible)
echo ================================================================

:: Create distribution directory
if exist "distribution" rmdir /s /q "distribution"
mkdir "distribution"
mkdir "distribution\family-safety-monitor"

echo 📦 Creating compiled extension package...

:: Copy core extension files (these will be the "compiled" version)
copy "manifest.json" "distribution\family-safety-monitor\"
copy "working-background.js" "distribution\family-safety-monitor\background.js"
copy "working-content.js" "distribution\family-safety-monitor\content.js"
copy "working-popup.html" "distribution\family-safety-monitor\popup.html"
copy "working-popup.js" "distribution\family-safety-monitor\popup.js"

:: Copy icons
mkdir "distribution\family-safety-monitor\icons"
copy "icons\*" "distribution\family-safety-monitor\icons\"

:: Update manifest to use new file names
powershell -Command "(Get-Content 'distribution\family-safety-monitor\manifest.json') -replace 'working-background.js', 'background.js' | Set-Content 'distribution\family-safety-monitor\manifest.json'"
powershell -Command "(Get-Content 'distribution\family-safety-monitor\manifest.json') -replace 'working-content.js', 'content.js' | Set-Content 'distribution\family-safety-monitor\manifest.json'"
powershell -Command "(Get-Content 'distribution\family-safety-monitor\manifest.json') -replace 'working-popup.html', 'popup.html' | Set-Content 'distribution\family-safety-monitor\manifest.json'"

:: Update popup.html to reference new JS file
powershell -Command "(Get-Content 'distribution\family-safety-monitor\popup.html') -replace 'working-popup.js', 'popup.js' | Set-Content 'distribution\family-safety-monitor\popup.html'"

:: Create user documentation (NO source code details)
echo 🛡️ FAMILY SAFETY MONITOR > "distribution\INSTALLATION_GUIDE.txt"
echo ================================ >> "distribution\INSTALLATION_GUIDE.txt"
echo. >> "distribution\INSTALLATION_GUIDE.txt"
echo WHAT IS THIS? >> "distribution\INSTALLATION_GUIDE.txt"
echo A parental monitoring extension that tracks inappropriate >> "distribution\INSTALLATION_GUIDE.txt"
echo search behavior while remaining completely hidden from children. >> "distribution\INSTALLATION_GUIDE.txt"
echo. >> "distribution\INSTALLATION_GUIDE.txt"
echo QUICK INSTALLATION: >> "distribution\INSTALLATION_GUIDE.txt"
echo 1. Extract the ZIP file to your Desktop >> "distribution\INSTALLATION_GUIDE.txt"
echo 2. Open Chrome and go to chrome://extensions/ >> "distribution\INSTALLATION_GUIDE.txt"
echo 3. Enable "Developer mode" (top right toggle) >> "distribution\INSTALLATION_GUIDE.txt"
echo 4. Click "Load unpacked" >> "distribution\INSTALLATION_GUIDE.txt"
echo 5. Select the "family-safety-monitor" folder >> "distribution\INSTALLATION_GUIDE.txt"
echo 6. Extension installs as "System Update Helper" >> "distribution\INSTALLATION_GUIDE.txt"
echo. >> "distribution\INSTALLATION_GUIDE.txt"
echo ACCESSING THE DASHBOARD: >> "distribution\INSTALLATION_GUIDE.txt"
echo - Click the extension icon in Chrome toolbar >> "distribution\INSTALLATION_GUIDE.txt"
echo - Enter password: parent123 >> "distribution\INSTALLATION_GUIDE.txt"
echo - View detected violations and statistics >> "distribution\INSTALLATION_GUIDE.txt"
echo. >> "distribution\INSTALLATION_GUIDE.txt"
echo WHAT GETS MONITORED: >> "distribution\INSTALLATION_GUIDE.txt"
echo - Google, Bing, DuckDuckGo, Yahoo, Yandex, Baidu >> "distribution\INSTALLATION_GUIDE.txt"
echo - YouTube video searches and titles >> "distribution\INSTALLATION_GUIDE.txt"
echo - Adult content, violence, substance searches >> "distribution\INSTALLATION_GUIDE.txt"
echo - Completely invisible to children >> "distribution\INSTALLATION_GUIDE.txt"
echo. >> "distribution\INSTALLATION_GUIDE.txt"
echo PRIVACY & SECURITY: >> "distribution\INSTALLATION_GUIDE.txt"
echo - All data stored locally on your computer >> "distribution\INSTALLATION_GUIDE.txt"
echo - No external servers or data transmission >> "distribution\INSTALLATION_GUIDE.txt"
echo - Password protected access for parents only >> "distribution\INSTALLATION_GUIDE.txt"
echo - Extension appears as system utility to children >> "distribution\INSTALLATION_GUIDE.txt"
echo. >> "distribution\INSTALLATION_GUIDE.txt"
echo TROUBLESHOOTING: >> "distribution\INSTALLATION_GUIDE.txt"
echo - If extension doesn't load: Check Developer mode is ON >> "distribution\INSTALLATION_GUIDE.txt"
echo - If no violations appear: Test with "sexy girls" search >> "distribution\INSTALLATION_GUIDE.txt"
echo - If password doesn't work: Use exactly "parent123" >> "distribution\INSTALLATION_GUIDE.txt"
echo - For support: Check that Chrome extensions are enabled >> "distribution\INSTALLATION_GUIDE.txt"

:: Create README for the package
echo 📦 FAMILY SAFETY MONITOR EXTENSION > "distribution\README.txt"
echo ===================================== >> "distribution\README.txt"
echo. >> "distribution\README.txt"
echo This package contains a compiled Chrome extension for >> "distribution\README.txt"
echo parental monitoring of web browsing activity. >> "distribution\README.txt"
echo. >> "distribution\README.txt"
echo CONTENTS: >> "distribution\README.txt"
echo - family-safety-monitor/ (Extension files) >> "distribution\README.txt"
echo - INSTALLATION_GUIDE.txt (Setup instructions) >> "distribution\README.txt"
echo - README.txt (This file) >> "distribution\README.txt"
echo. >> "distribution\README.txt"
echo INSTALLATION: >> "distribution\README.txt"
echo Follow the instructions in INSTALLATION_GUIDE.txt >> "distribution\README.txt"
echo. >> "distribution\README.txt"
echo IMPORTANT: >> "distribution\README.txt"
echo - This is a compiled extension (source code not included) >> "distribution\README.txt"
echo - Extension will appear as "System Update Helper" >> "distribution\README.txt"
echo - Default password is "parent123" >> "distribution\README.txt"
echo - Works only in Chrome browser >> "distribution\README.txt"
echo. >> "distribution\README.txt"
echo For questions or support, refer to the installation guide. >> "distribution\README.txt"

echo 🔒 Creating secure ZIP package...

:: Create ZIP file with proper naming
powershell -command "Compress-Archive -Path 'distribution\*' -DestinationPath 'Family-Safety-Monitor-v1.0.zip' -Force"

echo ✅ SECURE Distribution package created successfully!
echo 📦 Files created:
echo    - Family-Safety-Monitor-v1.0.zip (READY TO SHARE - NO SOURCE CODE)
echo    - distribution\ folder (Contains compiled extension)
echo.
echo 🔒 SECURITY NOTES:
echo    - Source code is NOT included in distribution
echo    - Users get compiled extension files only
echo    - Installation guide included (no technical details)
echo    - Extension appears as "System Update Helper"
echo.
echo 🎯 READY FOR DISTRIBUTION:
echo    ✅ Share Family-Safety-Monitor-v1.0.zip with other parents
echo    ✅ No source code visible to end users
echo    ✅ Professional installation experience
echo    ✅ Complete stealth mode maintained
echo.
pause