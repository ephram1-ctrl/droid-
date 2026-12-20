# ESP32-S3 + ATECC608B Wiring & Safe Lab Guide

## v0.4 Minimum Hardware (Low Cost, ~$10–$14)
- **ESP32-S3 DevKitC** (or Seeed XIAO ESP32-S3)
- Built-in `BOOT` button (`GPIO0`) serves as the owner physical-presence switch.
- Built-in USB-C port connects to your Windows PC running `DroidRescue.Desktop`.

## v0.5 Secure Element Upgrade (~$15–$25)
| ATECC608B Breakout Pin | ESP32-S3 Pin | Purpose |
| :--- | :--- | :--- |
| `VCC` | `3V3` | 3.3V Regulated Power (NEVER 5V) |
| `GND` | `GND` | Common Ground |
| `SDA` | `GPIO8` | I²C Data |
| `SCL` | `GPIO9` | I²C Clock |

> **Important:** Add 4.7 kΩ pull-up resistors to `SDA`/`SCL` if your breakout board does not already include them. Only test with synthetic lab keys — never connect or probe someone else's locked phone.
