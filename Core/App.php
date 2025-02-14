<?php

namespace Core;

use Core\Request;

/**
 * Main run file for your app
 */
class App {

    private Controller $controller;
    /**
     * Init the main process
     */
    public function __construct() {
        date_default_timezone_set(\App\Config\Common::getDefaultTimezone());
        return $this;
    }

    /**
     * Run the app
     * 
     * Perform app behavior with controller and action based on the request on URL
     */
    public function run() {
        // Parse URL to determining the controller, action, params will passed to action, query params
        $request = new Request();
        
        // Init controller
        
        $isNotFound = false;
        if (!$this->setController($request->controller)){
            $isNotFound = true;
        } else {
            if (!method_exists($this->controller, $request->action)){
                $isNotFound = true;
            }
        }
        
        // Fix for error 404 (not found)
        if ($isNotFound){
            $notFound = \App\Config\Routes::getCustom404();
            $notFoundParams = explode('/', $notFound);
            $request->controller = $notFoundParams[0];
            $this->setController($request->controller);
            $request->action = \App\Config\Routes::getDefaulAction();
            if (isset($notFoundParams[1])){
                $request->action = $notFoundParams[1];
            }
        }
        
        
        // Assign request params that parsed to controller
        $this->controller->request = $request;
        
        // Perform action in controller
        $action = $request->action;
        $this->controller->$action(...$request->params);
    }
    
    private function setController(string $controllerName): bool{
        $class = '\\App\\Controller\\' . $controllerName . 'Controller';
        if (!class_exists($class)){
            return false;
        }
        $this->controller = new $class();
        return true;
    }

}
