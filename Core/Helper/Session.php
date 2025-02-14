<?php

namespace Core\Helper;

use Core\Helper\Session\DBSessionHandler as DBSessionHandler;

abstract class Session{
    
    private static DBSessionHandler $DBSessionHandler;

    public function __construct() {
        if (!isset($this::$DBSessionHandler)){
            $db = new \Core\Db();
            if (!$db->isSetConnection()){
                $db->setConnection($this->createConnection());
            }

            $this::$DBSessionHandler = new DBSessionHandler($db->getConnection());
            
            // Start the session if it is not start before
            if (session_status() === PHP_SESSION_NONE){
                session_start();
            }
        }
        return $this;
    }
    
    public function get($key = ''){
        return ($this->has($key)) ? $_SESSION[$key] : null;
    }
    public function has($key = ''): bool{
        return (isset($_SESSION[$key])) ? true : false;
    }
    public function set($key = '', $value = ''){
        $_SESSION[$key] = $value;
        return $this;
    }
    public function remove($key = ''){
        unset($_SESSION[$key]);
        return $this;
    }

    protected abstract function createConnection(): \PDO;
}
