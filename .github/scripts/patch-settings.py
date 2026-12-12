#!/usr/bin/env python3
"""Patch settings.gradle.kts to add pluginManagement with gradlePluginPortal."""
import sys

path = "android/settings.gradle.kts"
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