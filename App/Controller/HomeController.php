<?php

namespace App\Controller;

class HomeController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Home\Main();
        $this->view($view);
    }

}
