<?php

namespace Core\Config;

abstract class Routes {

    const KEY_FROM = 'from';
    const KEY_TO = 'to';
    const KEY_MODE = 'mode';
    const VALUE_MODE_DEFAULT = 'default';
    const VALUE_MODE_REDIRECT = 'redirect';

    /**
     * Get the list of routes
     * 
     * @return array list of routes  
     * 
     *      EX: list = [
     *         [
     *              self::KEY_FROM => 'bai-viet\/(.+)-([\d]+)\.html',
     *              self::KEY_TO   => 'post/detail/$2',
     *              self::KEY_MODE => self::VALUE_MODE_DEFAULT
     *          ]
     *      ]
     */
    abstract public static function getRoutes(): array;

    /**
     * Get the default controller for your app
     * 
     * When client access your app without specific controller, ex: BASE_URL/. The default controller will use in this situation
     * 
     * @return string the default controller name of your app  
     * Ex: 'Home'
     */
    abstract public static function getDefaulController(): string;

    /**
     * Get the default action for your app
     * 
     * When client access your app with controller, but without specific action, ex: BASE_URL/home. The default action will use in this situation
     * 
     * @return string the default action name of your app  
     * Ex: 'index' 
     */
    abstract public static function getDefaulAction(): string;
    
    abstract public static function getCustom404(): string;
}
