#!/bin/bash

# iOS Production Setup Script for Vibe Journal
# This script helps you configure everything needed for iOS App Store submission

set -e

echo "🍎 Vibe Journal - iOS Production Setup"
echo "======================================"
echo ""

# Check if user is logged into EAS
echo "✓ Checking EAS login status..."
if ! eas whoami > /dev/null 2>&1; then
    echo "❌ Not logged into EAS. Please run: eas login"
    exit 1
fi

ACCOUNT=$(eas whoami)
echo "✓ Logged in as: $ACCOUNT"
echo ""

# Check for Apple Team ID in eas.json
echo "📋 Checking eas.json configuration..."
if grep -q "YOUR_APPLE_TEAM_ID" eas.json; then
    echo "⚠️  WARNING: Apple Team ID not configured"
    echo ""
    echo "   Please update eas.json line 54 with your Apple Team ID"
    echo "   Get it from: https://developer.apple.com/account (Membership section)"
    echo ""
    read -p "   Have you updated eas.json with your Team ID? (y/n) " -n 1 -r
    echo ""
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "   Please update eas.json first, then re-run this script"
        exit 1
    fi
fi
echo "✓ eas.json configured"
echo ""

# Check if Gemini API key secret exists
echo "🔑 Checking EAS secrets..."
if eas secret:list 2>&1 | grep -q "EXPO_PUBLIC_GEMINI_KEY"; then
    echo "✓ Gemini API key secret already configured"
else
    echo "⚠️  Gemini API key not found in EAS secrets"
    echo ""
    read -p "   Do you want to add it now? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "   Enter your Gemini API key: " GEMINI_KEY
        eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value "$GEMINI_KEY"
        echo "✓ Gemini API key added"
    else
        echo "   Skipping... You can add it later with:"
        echo "   eas secret:create --scope project --name EXPO_PUBLIC_GEMINI_KEY --value YOUR_KEY"
    fi
fi
echo ""

# Check for app icon
echo "🎨 Checking app assets..."
if [ ! -f "assets/icon.png" ]; then
    echo "⚠️  WARNING: assets/icon.png not found"
    echo "   You'll need a 1024x1024px icon for App Store submission"
else
    # Check icon size
    if command -v file > /dev/null 2>&1; then
        ICON_INFO=$(file assets/icon.png)
        echo "✓ App icon found: $ICON_INFO"
    else
        echo "✓ App icon found"
    fi
fi

if [ ! -f "assets/splash-icon.png" ]; then
    echo "⚠️  WARNING: assets/splash-icon.png not found"
else
    echo "✓ Splash screen found"
fi
echo ""

# Pre-build checklist
echo "📝 Pre-Build Checklist:"
echo "======================="
echo ""
echo "Before building, make sure you have:"
echo ""
echo "  [ ] Apple Developer account ($99/year)"
echo "  [ ] Apple Team ID configured in eas.json"
echo "  [ ] App icon (1024x1024px) at assets/icon.png"
echo "  [ ] Splash screen at assets/splash-icon.png"
echo "  [ ] Gemini API key configured as EAS secret"
echo "  [ ] Privacy policy written and hosted online"
echo "  [ ] Screenshots ready (or will be taken from device)"
echo ""
read -p "Have you completed the checklist above? (y/n) " -n 1 -r
echo ""
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "📖 Please complete the checklist items first."
    echo "   See IOS_PRODUCTION_GUIDE.md for detailed instructions."
    exit 0
fi

# Build confirmation
echo ""
echo "🚀 Ready to build iOS production version!"
echo ""
echo "This will:"
echo "  1. Upload your code to EAS servers"
echo "  2. Ask for Apple ID credentials (if needed)"
echo "  3. Create/update certificates and provisioning profiles"
echo "  4. Build the .ipa file (~15-30 minutes)"
echo "  5. Make it ready for App Store submission"
echo ""
read -p "Start the production build now? (y/n) " -n 1 -r
echo ""
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo ""
    echo "🏗️  Starting production build..."
    echo ""
    eas build --profile production --platform ios
    
    echo ""
    echo "✅ Build started!"
    echo ""
    echo "📊 Monitor progress at:"
    echo "   https://expo.dev/accounts/$ACCOUNT/projects/vibe-journal/builds"
    echo ""
    echo "⏰ This typically takes 15-30 minutes."
    echo ""
    echo "📱 Next steps after build completes:"
    echo "   1. Download and test on a real iOS device"
    echo "   2. Submit to App Store: eas submit --platform ios --latest"
    echo "   3. Complete App Store Connect listing"
    echo "   4. Submit for review"
    echo ""
else
    echo ""
    echo "Build cancelled. Run this script again when ready!"
    echo ""
    echo "Or build manually with:"
    echo "  eas build --profile production --platform ios"
fi

echo ""
echo "Good luck with your App Store submission! 🎉"

