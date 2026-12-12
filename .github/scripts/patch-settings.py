#!/usr/bin/env python3
"""Patch settings.gradle(.kts) files to add pluginManagement with gradlePluginPortal."""
import sys
import os

def patch_file(path):
    """Patch a settings.gradle(.kts) file to add pluginManagement."""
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
        print(f"Already patched: {path}")

def find_and_patch(base_dir, filename):
    """Find and patch a settings file."""
    path = os.path.join(base_dir, filename)
    if os.path.exists(path):
        patch_file(path)
        return True
    return False

# Patch project settings (both .kts and .gradle)
project_settings_kts = "android/settings.gradle.kts"
project_settings = "android/settings.gradle"

patched = False
if os.path.exists(project_settings_kts):
    patch_file(project_settings_kts)
    patched = True
elif os.path.exists("android/settings.gradle"):
    patch_file("android/settings.gradle")
    patched = True

if not patched:
    print("ERROR: No project settings.gradle(.kts) found!")
    sys.exit(1)

# Also patch the React Native Gradle plugin settings
rn_gradle_plugin_settings = "node_modules/@react-native/gradle-plugin/settings.gradle.kts"
if os.path.exists(rn_gradle_plugin_settings):
    patch_file(rn_gradle_plugin_settings)
else:
    print(f"Warning: {rn_gradle_plugin_settings} not found")

print("All patching complete")