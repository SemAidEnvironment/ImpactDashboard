#!/usr/bin/env bash
set -euo pipefail

# Run this on PythonAnywhere after setting:
#   PA_USERNAME=your_pythonanywhere_username
#   PA_DOMAIN=your_pythonanywhere_username.pythonanywhere.com
#   PA_HOST=www.pythonanywhere.com
#
# If your account is on eu.pythonanywhere.com, set:
#   PA_HOST=eu.pythonanywhere.com

: "${PA_USERNAME:?Set PA_USERNAME to your PythonAnywhere username}"
: "${PA_DOMAIN:?Set PA_DOMAIN to your PythonAnywhere domain}"
: "${PA_HOST:=www.pythonanywhere.com}"
: "${API_TOKEN:?Generate a PythonAnywhere API token first}"

cd "$HOME/ImpactDashboard"
git pull --ff-only

curl -sS -X POST \
  -H "Authorization: Token ${API_TOKEN}" \
  "https://${PA_HOST}/api/v0/user/${PA_USERNAME}/webapps/${PA_DOMAIN}/reload/"

echo
echo "Pulled latest Git changes and reloaded ${PA_DOMAIN}."
