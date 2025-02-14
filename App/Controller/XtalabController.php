<?php

namespace App\Controller;

class XtalabController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Service\Xtalab();
        $this->view($view);
    }
}