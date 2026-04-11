#!/bin/bash
npm run build:tokens && git add . && git commit -m "$1" && git push
