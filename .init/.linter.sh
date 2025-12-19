#!/bin/bash
cd /home/kavia/workspace/code-generation/genre-book-finder-189776-189785/reading_app_frontend
npm run build
EXIT_CODE=$?
if [ $EXIT_CODE -ne 0 ]; then
   exit 1
fi

