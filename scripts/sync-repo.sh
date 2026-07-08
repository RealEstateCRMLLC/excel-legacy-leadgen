#!/bin/bash
# Excel Legacy Realty Group - Repository Sanitization Protocol
# DO NOT RUN WITHOUT UNDERSTANDING: This script syncs, merges, and cleans the repo.

set -e

echo "======================================"
echo "Starting Git Sanitization Protocol..."
echo "======================================"

# 1. Upstream Sync
echo "--> Fetching and pulling from origin master..."
git fetch origin master
git pull origin master || echo "Warning: Pull failed or requires manual conflict resolution."

# 2. Branch Merging (Local AI Branches)
echo "--> Identifying local feature branches..."
BRANCHES=$(git branch --list | grep "jules-" || true)

if [ -n "$BRANCHES" ]; then
    for branch in $BRANCHES; do
        # Remove the asterisk if it's the current branch
        clean_branch=$(echo $branch | tr -d '* ')
        echo "--> Processing branch: $clean_branch"
        # Stash any current changes
        git stash
        # We don't automatically merge AI branches into master in this script to prevent unchecked overrides,
        # but we ensure they are caught up WITH master.
        git checkout $clean_branch
        git merge master --no-edit || echo "Warning: Merge conflict in $clean_branch"
    done
    # Return to master
    git checkout master
else
    echo "--> No local AI branches found."
fi

# 3. Submodule Cleanup
echo "--> Updating and cleaning all submodules recursively..."
git submodule update --init --recursive
git submodule foreach --recursive git clean -xfd
git submodule foreach --recursive git reset --hard

echo "======================================"
echo "Sanitization Complete. Repo is clean."
echo "======================================"
