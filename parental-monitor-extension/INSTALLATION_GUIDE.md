# Local Installation & Testing Guide

## Prerequisites
- Google Chrome browser (version 88 or higher)
- Windows 10/11 (your current system)

## Step 1: Prepare Icon Files

### Option A: Create Basic Icons (Recommended for testing)
1. Open `create-icons.html` in your browser
2. Right-click each canvas image
3. Select "Save image as..."
4. Save to the `icons/` folder with these exact names:
   - `icon16.png`
   - `icon48.png` 
   - `icon128.png`

### Option B: Use Any 16x16, 48x48, 128x128 PNG images
- Name them exactly as above and place in `icons/` folder

## Step 2: Load Extension in Chrome

1. **Open Chrome Extensions Page**
   - Type `chrome://extensions/` in address bar
   - OR: Menu → More Tools → Extensions

2. **Enable Developer Mode**
   - Toggle "Developer mode" switch (top right corner)

3. **Load the Extension**
   - Click "Load unpacked" button
   - Navigate to your `parental-monitor-extension` folder
   - Select the folder and click "Select Folder"

4. **Verify Installation**
   - Extension should appear in the list
   - Look for "Parental Monitor" with your icon
   - Check for any error messages (red text)

## Step 3: Test Basic Functionality

### Test 1: Extension Popup
1. Click the extension icon in Chrome toolbar
   - If not visible, click the puzzle piece icon and pin it
2. Popup should open showing the dashboard
3. Try switching between tabs: Dashboard, Violations, Settings

### Test 2: Settings Configuration
1. Click "Settings" tab in popup
2. Verify "Enable Monitoring" is checked
3. Try changing alert threshold
4. Click "Save Settings"
5. Close and reopen popup to verify settings persist

### Test 3: Violation Detection
1. Open a new tab
2. Go to Google and search for: "violent video games"
3. Open extension popup
4. Check Dashboard for violation count increase
5. Go to "Violations" tab to see the logged violation

### Test 4: YouTube Monitoring
1. Go to YouTube.com
2. Search for content with keywords like "action movie trailer"
3. Click on a video
4. Open extension popup and check for new violations

## Step 4: Run Automated Tests

1. **Open Test Suite**
   - Navigate to `test/test-extension.html` in your browser
   - OR: Right-click file → Open with → Chrome

2. **Run Tests**
   - Click "Run All Tests" button
   - Wait for all tests to complete
   - Check that most/all tests pass

## Step 5: Advanced Testing

### Performance Testing
1. Open Chrome Task Manager (Shift + Esc)
2. Look for "Extension: Parental Monitor"
3. Monitor memory usage while browsing
4. Should stay under 50MB for normal usage

### Console Debugging
1. Right-click extension icon → "Inspect popup"
2. Check Console tab for any errors
3. Background script errors: chrome://extensions → "Inspect views: background page"

## Troubleshooting Common Issues

### Issue: Extension won't load
**Solution:**
- Check that all files are in correct folders
- Ensure manifest.json is valid
- Look for error messages in chrome://extensions

### Issue: Popup doesn't open
**Solution:**
- Check browser console for errors
- Verify popup.html file exists and is valid
- Try reloading the extension

### Issue: No violations detected
**Solution:**
- Check that monitoring is enabled in Settings
- Verify you're searching for keywords in violation-rules.json
- Check browser console for JavaScript errors

### Issue: Icons not showing
**Solution:**
- Ensure icon files exist in icons/ folder
- Check file names match exactly: icon16.png, icon48.png, icon128.png
- Try reloading the extension

## Development Testing

### Live Reload During Development
1. Make changes to code files
2. Go to chrome://extensions
3. Click refresh icon on your extension
4. Test changes immediately

### Debug Background Script
1. Go to chrome://extensions
2. Click "Inspect views: background page"
3. Use Console and Sources tabs for debugging

### Debug Content Scripts
1. Go to YouTube or any monitored site
2. Press F12 to open DevTools
3. Check Console for content script messages
4. Use Sources tab to set breakpoints

## Testing Checklist

- [ ] Extension loads without errors
- [ ] Popup opens and displays correctly
- [ ] All three tabs (Dashboard, Violations, Settings) work
- [ ] Settings can be saved and persist
- [ ] Search queries are detected and logged
- [ ] YouTube content is monitored
- [ ] Violations appear in the violations list
- [ ] Export functionality works
- [ ] Badge shows violation count
- [ ] No console errors during normal usage

## Next Steps

Once basic testing is complete:
1. Test with real browsing patterns
2. Verify privacy - no data leaves your computer
3. Test performance with extended use
4. Customize violation rules for your needs
5. Consider adding custom keywords

## Support

If you encounter issues:
1. Check the console for error messages
2. Verify all files are present and correctly named
3. Try reloading the extension
4. Check Chrome version compatibility
5. Review the manual test guide for detailed troubleshooting