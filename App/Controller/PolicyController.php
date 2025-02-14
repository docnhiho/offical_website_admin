<?php

namespace App\Controller;

class PolicyController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Policy\Main();
        $this->view($view);
    }
}