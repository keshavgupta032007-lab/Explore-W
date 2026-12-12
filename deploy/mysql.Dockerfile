FROM mysql:8.4
# Official MySQL entrypoint runs these scripts on an empty data volume only.
COPY database/schema.sql /docker-entrypoint-initdb.d/01-schema.sql
COPY database/seed.sql /docker-entrypoint-initdb.d/02-seed.sql
COPY database/functions.sql /docker-entrypoint-initdb.d/03-functions.sql
COPY database/triggers.sql /docker-entrypoint-initdb.d/04-triggers.sql
COPY database/procedures.sql /docker-entrypoint-initdb.d/05-procedures.sql
COPY database/views.sql /docker-entrypoint-initdb.d/06-views.sql
COPY database/grants.sql /tmp/explore-grants.sql
# The image creates MYSQL_USER@'%' with database-wide grants; narrow them.
RUN (echo "REVOKE ALL PRIVILEGES ON explore_w_db.* FROM 'explore_w_app'@'%';" && sed "s/@'127.0.0.1'/@'%'/g" /tmp/explore-grants.sql) > /docker-entrypoint-initdb.d/07-grants.sql && rm /tmp/explore-grants.sql
EXPOSE 3306
# Small demo database on a 512 MiB instance. Monitor resource consumption.
CMD ["mysqld", "--innodb-buffer-pool-size=64M", "--max-connections=40", "--performance-schema=OFF", "--log-bin-trust-function-creators=ON"]
