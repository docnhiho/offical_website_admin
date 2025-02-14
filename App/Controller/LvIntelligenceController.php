<?php

namespace App\Controller;

class LvIntelligenceController extends \App\Base\Controller {

    public function index() {
        $view = new \App\View\Technology\LvIntelligence();
        $this->view($view);
    }
}