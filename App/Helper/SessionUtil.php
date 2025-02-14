<?php

namespace App\Helper;

class SessionUtil extends \Core\Helper\Session {

    protected function createConnection(): \PDO {
        $dsn = "mysql:host=" . \App\Config\Db::dbHost() . ";dbname=" . \App\Config\Db::dbName() . ";charset=utf8";
        $connection = new \PDO($dsn, \App\Config\Db::dbUser(), \App\Config\Db::dbPass());
        $connection->setAttribute(\PDO::ATTR_ERRMODE, \PDO::ERRMODE_EXCEPTION);
        return $connection;
    }
}
