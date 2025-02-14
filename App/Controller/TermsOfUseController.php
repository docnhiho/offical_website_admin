<?php

namespace App\Controller;

class TermsOfUseController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\TermsOfUse\Main();
        $this->view($view);
    }
}