import { Options, Sequelize } from 'sequelize';
import { mysqlConfig } from '../../shared';
import { setupEnviroment } from '../../setup';

export const setUpSequelize = (options: Options = {}) => {
  setupEnviroment();

  const sequelize = new Sequelize({
    host: mysqlConfig.hostMysql,
    port: +mysqlConfig.portMysql,
    username: mysqlConfig.userMysql,
    password: mysqlConfig.passMysql,
    dialect: 'mysql',
    ...options,
  });

  return sequelize;
};
