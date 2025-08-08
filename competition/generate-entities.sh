source .env

if [ -n "${MYSQL_ENV_USER:-}" ] && [ -n "${MYSQL_ENV_PASSWORD:-}" ]; then
    echo "Start generator 🚀🚀🚀"
    yarn typeorm-model-generator \
        -h ${MYSQL_ENV_HOST} \
        -d ${MYSQL_ENV_DATABASE} \
        -u ${MYSQL_ENV_USER} \
        -x ${MYSQL_ENV_PASSWORD} \
        -e ${MYSQL_ENV_TYPE} \
        -p ${MYSQL_ENV_PORT} \
        -o ./src/databases/mysql/${MYSQL_ENV_DATABASE} \
        --baseEntity \
        --activeRecord
else
    echo "SETUP INFO: No Environment variables given!"
fi
