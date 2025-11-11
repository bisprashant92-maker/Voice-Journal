# Fix: SSL/TLS Error with Tunnel URL

## The Problem
Android's SSL stack is rejecting the Expo tunnel URL because:
- URL: `https://u_vbnx8-bisprashant92-8082.exp.direct`
- Android's IDN (Internationalized Domain Name) converter fails
- Error: `Invalid input does not conform to the STD 3 ASCII`

## ✅ Solution 1: Use LAN Mode (Best Option)

If your device and computer are on the **same WiFi network**:

1. Stop Metro (Ctrl+C if running)
2. Start with LAN:
   ```bash
   npx expo start --clear --lan
   ```
3. Scan the new QR code
4. It should connect without SSL errors

## ✅ Solution 2: Manual URL Entry

If LAN doesn't work, manually enter URL:

1. Open dev client on device
2. Instead of scanning QR, tap "Enter URL manually"
3. Enter: `http://192.168.0.111:8081` (or the IP shown in terminal)
4. Make sure device and computer are on same network

## ✅ Solution 3: USB Connection

If available, use USB debugging:

1. Connect device via USB
2. Enable USB debugging on device
3. Run: `npx expo start --android`
4. This bypasses network entirely

## ✅ Solution 4: Update Expo

Sometimes updating fixes tunnel issues:

```bash
npm install -g @expo/cli@latest
npx expo start --clear --tunnel
```

## Why This Happens

- Expo tunnel URLs use special characters in subdomain
- Older Android versions have strict IDN validation
- SSL handshake fails when SNI (Server Name Indication) is created

**The tunnel URL format is incompatible with your Android device's SSL stack.**

Try LAN mode first - it should work if you're on the same network!

