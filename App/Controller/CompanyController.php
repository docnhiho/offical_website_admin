<?php

namespace App\Controller;

class CompanyController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Company\Main();
        $this->view($view);
    }
}