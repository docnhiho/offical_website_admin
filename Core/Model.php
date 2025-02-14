<?php
namespace Core;

abstract class Model
{
    public \Core\Db $db;
    public function __construct() {
        $this->db = new \Core\Db();
        if (!$this->db->isSetConnection()){
            $this->db->setConnection($this->createConnection());
        }
    }

    protected abstract function createConnection(): \PDO;
}
