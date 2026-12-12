#!/usr/bin/env python3
"""Patch settings.gradle(.kts) to add pluginManagement with gradlePluginPortal."""
import sys
import os

# Try both .kts and non-.kts versions
for fname in ["android/settings.gradle.kts", "android/settings.gradle"]:
    path = fname
    if os.path.exists(path):
        print(f"Found: {path}")
        break
else:
    print(f"Current directory: {os.getcwd()}")
    print(f"Android dir contents: {os.listdir('android') if os.path.exists('android') else 'NO ANDROID DIR'}")
    print("ERROR: Neither settings.gradle.kts nor settings.gradle found!")
    sys.exit(1)

path = "android/settings.gradle.kts" if os.path.exists("android/settings.gradle.kts") else "android/settings.gradle"
print(f"Patching: {path}")

with open(path, "r") as f:
    content = f.read()

if "pluginManagement" not in content:
    plugin_mgmt = """pluginManagement {
  repositories {
    gradlePluginPortal()
    google()
    mavenCentral()
  }
}

"""
    with open(path, "w") as f:
        f.write(plugin_mgmt + content)
    print(f"Patched: {path}")
else:
    print("Already patched")