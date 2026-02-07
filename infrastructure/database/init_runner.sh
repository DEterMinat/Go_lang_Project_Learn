#!/bin/sh
set -e

# Define the order of directories to process
# Only process directories that exist
for dir in $(find /docker-entrypoint-initdb.d -mindepth 1 -maxdepth 1 -type d | sort); do
    echo "Processing directory: $dir"
    for sql_file in $(find "$dir" -maxdepth 1 -name "*.sql" | sort); do
        echo "Executing: $sql_file"
        psql -U "$POSTGRES_USER" -d "$POSTGRES_DB" -f "$sql_file"
    done
done
