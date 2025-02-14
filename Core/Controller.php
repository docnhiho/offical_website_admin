<?php

namespace Core;

class Controller {
    public \Core\Request $request;
    
    public function __construct() {
        
    }
    public function view(\Core\View $view){
        $view->render();
    }
    public function redirect(string $url){
        header("Location: " . $url);
        die();
    }
}
