<?php

namespace App\Controller;

class ElpController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Service\Elp();
        $this->view($view);
    }
}