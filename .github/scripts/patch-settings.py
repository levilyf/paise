#!/usr/bin/env python3
"""Patch settings.gradle.kts to add pluginManagement with gradlePluginPortal."""
import sys
import os

path = "android/settings.gradle.kts"

# Debug: list directory contents
print(f"Current directory: {os.getcwd()}")
print(f"Looking for: {path}")
print(f"Exists: {os.path.exists(path)}")
if os.path.exists("android"):
    print(f"Android dir contents: {os.listdir('android')}")
else:
    print("Android directory does not exist!")

if not os.path.exists(path):
    print(f"ERROR: {path} not found!")
    sys.exit(1)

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
    print("Patched settings.gradle.kts")
else:
    print("Already patched")