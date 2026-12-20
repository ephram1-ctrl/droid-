// DroidRescue DSRP v0.4 — ESP32-S3 USB Recovery Token Prototype Firmware (Educational Lab)
// Board: ESP32-S3 DevKitC / Xiao ESP32-S3 (Native USB CDC)
// Optional Secure Element (v0.5): ATECC608B via I2C (SDA=GPIO8, SCL=GPIO9, Addr=0x60)
//
// SECURITY NOTICE:
// - This prototype demonstrates framed challenge-response and physical owner-presence gating ONLY.
// - It does NOT bypass Android lock screens, FRP, or read encrypted phone files.
// - Dev-board RAM/flash is NOT tamper-resistant until paired with a dedicated Secure Element (ATECC608B).

#include <Arduino.h>
#include <mbedtls/sha256.h>
#include <mbedtls/ctr_drbg.h>
#include <mbedtls/entropy.h>

static constexpr int PRESENCE_BUTTON_PIN = 0; // BOOT button on most ESP32-S3 DevKits (active LOW)
static constexpr int STATUS_LED_PIN = 2;      // Status indicator LED
static constexpr unsigned long PRESENCE_TIMEOUT_MS = 10000;
static constexpr int MAX_FAILED_ATTEMPTS = 5;

static int g_failedAttempts = 0;
static bool g_lockedOut = false;
static uint32_t g_tokenEpoch = 1;

// Wait for physical owner button press before signing any challenge
static bool waitForPhysicalPresence(unsigned long timeoutMs) {
    unsigned long start = millis();
    digitalWrite(STATUS_LED_PIN, HIGH);
    while (millis() - start < timeoutMs) {
        if (digitalRead(PRESENCE_BUTTON_PIN) == LOW) {
            delay(40); // simple debounce
            if (digitalRead(PRESENCE_BUTTON_PIN) == LOW) {
                digitalWrite(STATUS_LED_PIN, LOW);
                return true;
            }
        }
        delay(20);
    }
    digitalWrite(STATUS_LED_PIN, LOW);
    return false;
}

static String sha256Hex(const String& input) {
    uint8_t digest[32];
    mbedtls_sha256_context ctx;
    mbedtls_sha256_init(&ctx);
    mbedtls_sha256_starts(&ctx, 0);
    mbedtls_sha256_update(&ctx, reinterpret_cast<const unsigned char*>(input.c_str()), input.length());
    mbedtls_sha256_finish(&ctx, digest);
    mbedtls_sha256_free(&ctx);

    char out[65];
    for (int i = 0; i < 32; ++i) {
        sprintf(out + (i * 2), "%02x", digest[i]);
    }
    out[64] = '\0';
    return String(out);
}

void setup() {
    pinMode(PRESENCE_BUTTON_PIN, INPUT_PULLUP);
    pinMode(STATUS_LED_PIN, OUTPUT);
    digitalWrite(STATUS_LED_PIN, LOW);
    Serial.begin(115200);
    while (!Serial && millis() < 3000) {}
    Serial.println("{\"event\":\"DSRP_TOKEN_READY\",\"version\":\"0.4-lab\",\"epoch\":1,\"se\":\"software-lab-mode\"}");
}

void loop() {
    if (!Serial.available()) return;

    String line = Serial.readStringUntil('\n');
    line.trim();
    if (line.length() == 0) return;

    if (line == "PING") {
        Serial.println("{\"event\":\"PONG\",\"lockedOut\":" + String(g_lockedOut ? "true" : "false") + "}");
        return;
    }

    if (g_lockedOut) {
        Serial.println("{\"event\":\"ERROR\",\"reason\":\"RETRY_LIMIT_EXCEEDED\"}");
        return;
    }

    // Expected frame: CHALLENGE:<sessionId>:<nonceBase64>
    if (line.startsWith("CHALLENGE:")) {
        Serial.println("{\"event\":\"AWAITING_BUTTON_PRESS\",\"timeoutMs\":10000}");
        if (!waitForPhysicalPresence(PRESENCE_TIMEOUT_MS)) {
            g_failedAttempts++;
            if (g_failedAttempts >= MAX_FAILED_ATTEMPTS) g_lockedOut = true;
            Serial.println("{\"event\":\"DENIED\",\"reason\":\"NO_PHYSICAL_PRESENCE\"}");
            return;
        }
        g_failedAttempts = 0;

        // v0.4 lab computes SHA-256 canonical digest over frame + epoch.
        // v0.5 upgrade replaces this step with ATECC608B hardware ECDSA P-256 signing
        // so the private key NEVER leaves the dedicated secure element.
        String canonical = line + "|" + String(g_tokenEpoch);
        String digest = sha256Hex(canonical);
        Serial.println(
            "{\"event\":\"SIGNED_DIGEST\",\"epoch\":" + String(g_tokenEpoch) +
            ",\"digestSha256\":\"" + digest + "\",\"note\":\"Replace with ATECC608B ECDSA in v0.5\"}"
        );
    } else {
        g_failedAttempts++;
        if (g_failedAttempts >= MAX_FAILED_ATTEMPTS) g_lockedOut = true;
        Serial.println("{\"event\":\"ERROR\",\"reason\":\"UNKNOWN_FRAME\"}");
    }
}
