#!/usr/bin/env bash

set -e


echo "Start Project Setup"

sh generate_certs.sh

echo ""
echo "certificates generated and installed "


# ----- ENV File Backend ------
ENV_FILE_BACKEND="kommaKlarBackend/.env"
EXAMPLE_FILE_BACKEND="kommaKlarBackend/.env.example"

if [ ! -f "$ENV_FILE_BACKEND" ]; then
  if [ -f "$EXAMPLE_FILE_BACKEND" ]; then
    echo "create .env from .env.example"
    cp "$EXAMPLE_FILE_BACKEND" "$ENV_FILE_BACKEND"
  else
    echo ".env.example is missing"
    exit 1
  fi
else
  echo ".env already exists "
fi

# SESSION SECRET generieren
if grep -q "changeMe" "$ENV_FILE_BACKEND"; then
  echo "Generate SESSION_SECRET..."
  SECRET=$(openssl rand -base64 32)

  if [[ "$OSTYPE" == "darwin"* ]]; then
    sed -i '' "s/changeMe/$SECRET/" "$ENV_FILE_BACKEND"
  else
    sed -i "s/changeMe/$SECRET/" "$ENV_FILE_BACKEND"
  fi
fi

echo ""
echo "Standard User Setup"

# Username (default: admin)
read -p "Standard Username [admin]: " ADMIN_USER
ADMIN_USER=${ADMIN_USER:-admin}

# Password (silent input!)
read -s -p "Standard  Password: " ADMIN_PASSWORD
echo ""

# Passwort bestätigen
read -s -p "Confirm Password: " ADMIN_PASSWORD_CONFIRM
echo ""

if [ "$ADMIN_PASSWORD" != "$ADMIN_PASSWORD_CONFIRM" ]; then
  echo "Passwords do not match"
  exit 1
fi

# in .env schreiben (safe replace)
if [[ "$OSTYPE" == "darwin"* ]]; then
  sed -i '' "s|STD_USERNAME=.*|STD_USERNAME=$ADMIN_USER|" "$ENV_FILE_BACKEND"
  sed -i '' "s|STD_PASSWORD=.*|STD_PASSWORD=$ADMIN_PASSWORD|" "$ENV_FILE_BACKEND"
else
  sed -i "s|STD_USERNAME=.*|STD_USERNAME=$ADMIN_USER|" "$ENV_FILE_BACKEND"
  sed -i "s|STD_PASSWORD=.*|STD_PASSWORD=$ADMIN_PASSWORD|" "$ENV_FILE_BACKEND"
fi


echo ""
echo " Setup complete!"
echo " Standard Username: $ADMIN_USER"