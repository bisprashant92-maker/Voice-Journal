# Fix: Tunnel URL SSL Handshake Error

## Problem
The error `java.io.IOException` with `Invalid input` and `does not conform to the STD 3 ASCII` is caused by Android's SSL stack not accepting the tunnel URL format.

**Root Cause:**
- Tunnel URL: `https://u_vbnx8-bisprashant92-8082.exp.direct`
- Android's IDN (Internationalized Domain Name) converter fails on the subdomain format
- SSL/TLS handshake fails when creating SNI (Server Name Indication)

## Solutions

### Option 1: Use LAN Mode (Recommended if on same network)
If your device and computer are on the same WiFi:

1. **Stop Metro:**
   ```bash
   # Press Ctrl+C in terminal
   ```

2. **Start with LAN instead of tunnel:**
   ```bash
   npx expo start --clear --lan
   ```

3. **Make sure device and computer are on same WiFi network**

### Option 2: Fix Network Configuration
If you must use tunnel, try:

1. **Check Android network security config**
2. **Update Expo CLI:**
   ```bash
   npm install -g @expo/cli@latest
   ```

3. **Clear Expo cache:**
   ```bash
   npx expo start --clear
   ```

### Option 3: Use Development Build with Different Connection
1. Instead of scanning QR, manually enter URL
2. Or use USB connection instead of WiFi

### Option 4: Rebuild Development Client
Sometimes a fresh build fixes SSL issues:

```bash
eas build --platform android --profile development
```

## Quick Fix to Try Now

**Try LAN mode first:**
1. Stop current Metro (Ctrl+C)
2. Run: `npx expo start --clear --lan`
3. Scan the new QR code
4. If that works, the tunnel URL was the issue

If LAN doesn't work (different networks), we'll need to investigate the tunnel URL format issue further.

