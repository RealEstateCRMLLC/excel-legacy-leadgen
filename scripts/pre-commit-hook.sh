#!/bin/bash
# Pre-commit hook to verify VERSION.md changes

echo "Running version check pre-commit hook..."

# Check if VERSION.md has been staged
if git diff --cached --name-only | grep -q "VERSION.md"; then
    echo "VERSION.md has been modified. Good."

    # Check if CHANGELOG.md is also staged
    if ! git diff --cached --name-only | grep -q "CHANGELOG.md"; then
        echo "Error: VERSION.md was changed but CHANGELOG.md was not updated."
        echo "Please update CHANGELOG.md with the new version details."
        exit 1
    fi
    exit 0
else
    # If this is just a minor typo fix, we might not want to block,
    # but per strict governance, all structural builds need a version bump.
    # We will issue a warning instead of a hard block to allow minor commits.
    echo "Warning: VERSION.md was NOT staged in this commit."
    echo "Ensure you are not missing a version bump for major feature additions."
    exit 0
fi
