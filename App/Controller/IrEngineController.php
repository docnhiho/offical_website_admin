<?php

namespace App\Controller;

class IrEngineController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Technology\IrEngine();
        $this->view($view);
    }
}