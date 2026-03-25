#!/bin/bash

# Exit immediately if a command exits with a non-zero status
set -e

# Run formatting
pnpm format

# Run linting
pnpm lint

# Run build
pnpm build
