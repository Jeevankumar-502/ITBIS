#!/usr/bin/env bash
set -e

echo "Health:"
curl -s http://127.0.0.1:8000/
echo
echo "Swagger: http://127.0.0.1:8000/docs"
