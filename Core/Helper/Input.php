<?php

namespace Core\Helper;

class Input {

    /**
     * Get the value of $_POST[$key]
     * @param string $key of post param
     * @return mixed|null if there are no value with this key then return null, otherwise return $_POST[$key]
     */
    public static function post(string $key) {
        if (!isset($_POST[$key])) {
            return null;
        }
        return $_POST[$key];
    }

    /**
     * Get the value of $_GET[$key]
     * @param string $key of get param
     * @return mixed|null if there are no value with this key then return null, otherwise return $_GET[$key]
     */
    public static function get(string $key) {
        if (!isset($_GET[$key])) {
            return null;
        }
        return $_GET[$key];
    }
    
    public static function rawJson(): array{
        $data = [];
        $input = file_get_contents('php://input');
        try {
            $data = json_decode($input, true);
            if ($data === null){
                $data = [];
            }
        } catch (Exception $ex) {
            $data = [];
        }
        return $data;
    }

}
