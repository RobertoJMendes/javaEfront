# Obs.: A api no Docker, não se comunica com Mysql do Windows - 070426

Caso baixe a Api, é necessário criar a seguinte:
# RESULTADO FINAL
create database users;
use users;
CREATE TABLE users(
id INT(10) NOT NULL AUTO_INCREMENT primary key,
name varchar(255),
email varchar(255),
createdAt datetime,
updatedAt datetime
);