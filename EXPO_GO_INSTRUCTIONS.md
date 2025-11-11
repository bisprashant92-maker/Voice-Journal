# 📱 How to Connect with Expo Go

## Current Status
✅ Dev Server Running on Port: **8085**
✅ Network IP: **192.168.1.213**

## Steps to Connect:

### 1. Switch to Expo Go Mode
In your terminal where the server is running, **press the 's' key**

You should see the message change from:
- ❌ "Using development build"
- ✅ "Using Expo Go"

A **new QR code** will appear!

### 2. Download Expo Go App
On your iPhone:
- Open App Store
- Search for "Expo Go"
- Download and install

### 3. Connect to Server

**Option A: Scan QR Code** (Easiest)
1. Open Expo Go app
2. Tap "Scan QR code"
3. Point at the NEW QR code in your terminal
4. App should load!

**Option B: Manual Entry**
1. Open Expo Go app
2. Tap "Enter URL manually"
3. Type: `exp://192.168.1.213:8085`
4. Tap "Connect"

## ⚠️ Important Notes

- Your iPhone and computer MUST be on the **same WiFi network**
- Don't use the old QR code - wait for the new one after pressing 's'
- If it still doesn't work, try the manual URL entry

## 🔗 URLs for Manual Entry

```
exp://192.168.1.213:8085
```

OR

```
http://192.168.1.213:8085
```

## Troubleshooting

If connection fails:
1. Check both devices are on same WiFi
2. Try turning off Windows Firewall temporarily
3. Restart Expo Go app
4. Press 'r' in terminal to reload

---

**Next Step: Go to your terminal and press 's' key now!**

