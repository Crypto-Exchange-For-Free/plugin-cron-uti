## Generate entities
```bash
$ npm install -g typeorm-model-generator
$ cd src/shared/database
$ mkdir <database>
$ typeorm-model-generator -h <host> -d <database> -p [port] -u <user> -x [password] -e mysql -o ./<database>

```
Example:
```bash
$ cd src/shared/database
$ mkdir peatio_production
$ typeorm-model-generator -h 127.0.0.1 -d peatio_production -p 3306 -u root -x vietnam2000 -e mysql -o ./peatio_production
$ typeorm-model-generator -h 127.0.0.1 -d wallet_production -p 3306 -u root -x vietnam2000 -e mysql -o ./src/shared/database/wallet_production
$ typeorm-model-generator -h 127.0.0.1 -d profit_production -p 3306 -u root -x vietnam2000 -e mysql -o ./src/shared/database/profit_production
```